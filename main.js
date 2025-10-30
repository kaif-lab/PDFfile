const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
const { report } = require("process");
const date = require("date-and-time");
const snd = require("../fdc/Mqtt/mqttSender.class");
const call_class = require("./Weightment/balanceWeightment");
const call = new call_class();
const now = new Date();

class ReportFdc {
  async report(str_Protocol) {
    var data = str_Protocol;
    let port = str_Protocol.split(":")[1];
    if (port == 1) {
      var ID = "BAL-ID";
      var data1 = str_Protocol.replace(/ComRead:\d:/, "").trim();
      var data2  =  data1.split('')[0]
      let reg = RegExp("^0+(?!$)",'g')
      data =  data1.replace(reg, "");
      // data = data2 + data
      let Bal_report = this.Bal_report(data, port, ID);
      return;
    }
    if (port == 2) {
      var ID = "VER-ID";
      data = str_Protocol.split(":")[2].trim();
      data = data.substr(data.search(/\d/));
      let Bal_report = this.Bal_report(data, port, ID);
    } else {
      data = str_Protocol.replace(/ComRead:\d:/, "").trim();
      // data =  str_Protocol.split(":")[2].trim()
      const now = new Date();
      let check = date.format(new Date(), "YYYY-MM-DD HH:mm:ss");
      var SplitsObj = check.split("-");
      var DateSplit = SplitsObj[2];
      DateSplit = DateSplit.split(" ");
      var Year = SplitsObj[0];
      var month = SplitsObj[1];
      var Day = DateSplit[0];
      await str_Protocol;
      // var Time = DateSplit[1]
      // var TimeSplit =  Time.split(':')[0] + Time.split(':')[1]
      var ID;
      var Time;
      var dates;
      let data_array = str_Protocol.split("\n");

      if (data.search("Calibration data") != -1) {
        for (let i = 0; i < data_array.length; i++) {
          data = data_array[i].trim();
          if (data == "" || data == null) continue;
          if (data.startsWith("Inst. ID")) {
            ID = data.split(":")[1];
          }
          if (data.startsWith("Cal. Time")) {
            Time = data.split(" ")[9];
            Time = Time.split(":")[1] + Time.split(":")[2];
          }
          if (data.startsWith("Cal. data")) {
            let main = data.split(" ")[9];
            month = main.split("/")[1]; //month
            dates = main.split("/")[2]; // dates
            Day = dates;
            Year = main.split("/")[0];
            Year = Year.split(":")[1]; // year
          }
        }
      } else {
        for (let i = 0; i < data_array.length; i++) {
          data = data_array[i].trim();
          if (data == "" || data == null) continue;
          if (data.startsWith("Inst. ID")) {
            ID = data.split(":")[1];
          }
          if (data.startsWith("Time")) {
            Time = data.split(" ")[13];
            Time = Time.split(":")[1] + Time.split(":")[2];
          }
          if (data.startsWith("Date")) {
            let main = data.split(" ")[13];
            month = main.split("/")[1]; //month
            dates = main.split("/")[2]; // dates
            Day = dates;
            Year = main.split("/")[0];
            Year = Year.split(":")[1]; // year

            // dates = dates.split("/")[1] + Time.split("/")[2]
          }
        }
      }
      if (ID != undefined) {
        await fs.mkdir(`${ID}/`, { recursive: true }, (err) => {
          if (err) {
            return console.error(err);
          }
          console.log("Directory created successfully!");
        });
        // if(Year){
        await fs.mkdir(
          path.join(`${ID}/${Year}`),
          { recursive: true },
          (err) => {
            if (err) {
              return console.error(err);
            }
            console.log("Directory created successfully!");
          }
        );
        // }
        // if(month){
        await fs.mkdir(
          path.join(`${ID}/${Year}/${month}`),
          { recursive: true },
          (err) => {
            if (err) {
              return console.error(err);
            }
            console.log("Directory created successfully!");
          }
        );
        //    if(Day){
        await fs.mkdir(
          path.join(`${ID}/${Year}/${month}/${Day}`),
          { recursive: true },
          (err) => {
            if (err) {
              return console.error(err);
            }
            console.log("Directory created successfully!");
          }
        );
        let objPath = `${ID}/${Year}/${month}/${Day}`;

        if (str_Protocol.search("Calibration data") != -1) {
          let name = `C-${Time}`;
          str_Protocol = str_Protocol.replace(/ComRead:\d:/, "").trim();
          let response = this.PrintDoc(str_Protocol, name, objPath);
        } else {
          let name = Time;
          str_Protocol = str_Protocol.replace(/ComRead:\d:/, "").trim();
          let response = this.PrintDoc(str_Protocol, name, objPath);
        }
      }
    }
  }

  async PrintDoc(data, Time, objPath) {
    const doc = new PDFDocument();
    data = data.replace(/(\r|\r|)/gm, "");
    doc.pipe(fs.createWriteStream(`${objPath}/${Time}.pdf`));

    doc.font("Palat32/Palat32.ttf").fontSize(14).text(data.toString(), 60, 150);

    doc.end();
  }
  async Bal_report(data, type_value, ID) {
    const now = new Date();
    var Curr_date = date.format(now, "YYYY-MM-DD");
    var Year = Curr_date.split("-")[0];
    var month = Curr_date.split("-")[1];
    var Day = Curr_date.split("-")[2];
    var Time = date.format(now, "HH:mm:ss");
    var min = Time.split(":")[0];
    var hour = Time.split(":")[1];
    Time = min + "-" + hour;

    let res_ponse = await call.dic_t(
      ID,
      Year,
      month,
      Day,
      type_value,
      data,
      Time
    );
    return;
  }
}
module.exports = ReportFdc;
