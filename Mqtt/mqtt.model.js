//packages
var mqtt_1 = require("mqtt");
const ip = require('ip');
const date = require('date-and-time');
const requestIp = require('request-ip');


//modules
var clsMqttHandler = require('./MQTTHandler.model');
const mqttSender = require('./mqttSender.class');

//mqtt connection
const client = mqtt_1.connect(`tcp://${ip.address()}:1883`);

//instances of Classes
const mqttHandler = new clsMqttHandler();
const mqttObj = new mqttSender();

const initRaspberryPi = async () => {
    try {
        var objMQTT = new MQTT();

        client.subscribe(`fdc_out`);
        console.log('fdc_out')

    } catch (e) {
        console.log(e.stack);
        process.exit();
    }
}

client.on("connect", initRaspberryPi);

client.on('message', function (topic, message) {
    let str_Protocol = message.toString();
    console.log(`Topic : ${topic} ; Message : ${message.toString()} , ${date.format(new Date(), 'YYYY-MM-DD HH:mm:ss')}`);
    let uniqueSerialNumber = topic.slice(0, -4);

    var objMQTT = new MQTT();
    // var Ip = requestIp.getClientIp(str_Protocol);
    // console.log(Ip)
    objMQTT.recivedData(str_Protocol, uniqueSerialNumber);

});


// const a = client.getLastMessageId();


class MQTT {

    recivedData(strRecivedData) {
        try {

            mqttHandler.handleProtocol(strRecivedData);
        } catch (error) {
            console.log(error);
        }
    }


}

module.exports = MQTT;