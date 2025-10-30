//packages
var mqtt = require("mqtt");
const ip = require('ip')

//mqtt connection
const client = mqtt.connect(`tcp://${ip.address()}:1883`);
const moment = require('moment');

class MQTTSender {
    sendData(dataToSend) {
    client.publish(`fdc_in`, str_Protocol, { qos: 2 }, (err, res) => {
        if (err) {
            console.log(err, "errr while sending mqtt packet")
            return
        }
        // console.log(res);
      });
    }
}

module.exports = MQTTSender;