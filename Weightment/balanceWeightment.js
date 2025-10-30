const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
const { report } = require("process");
class Balance{
    async dic_t(ID,Year,month,Day,type_value,str_Protocol,Time){
        try {
        await fs.mkdir(`${ID}/`, { recursive: true }, (err) => {
          if (err) {
            return console.error(err);
          }
          console.log("Directory created successfully!");
        });
        await fs.mkdir(path.join(`${ID}/${Year}`), { recursive: true }, (err) => {
          if (err) {
            return console.error(err);
          }
          console.log("Directory created successfully!");
        });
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
        if(type_value == '1') {
          let name = `BAL-${Time}`;
          let response = this.PrintDoc(str_Protocol, name, objPath);
          return
        } else {
          let name = `VER-${Time}`;
          let response = this.PrintDoc(str_Protocol, name, objPath);
          return
        }
    } catch (error) {
            console.log(error);
    }
      }
      async PrintDoc(data, Time, objPath) {
        const doc = new PDFDocument();
        doc.pipe(fs.createWriteStream(`${objPath}/${Time}.pdf`));
        doc.font("Palat32/Palat32.ttf").fontSize(14).text(data.toString(), 60, 150);
        doc.end();
      }
}
module.exports = Balance