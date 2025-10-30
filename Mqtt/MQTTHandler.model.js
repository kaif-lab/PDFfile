
//modules
const clsMqttSender = require('../Mqtt/mqttSender.class')
const index = require('../main')

//instances
const mqttSender = new clsMqttSender();
const ReportFdc = new index();




class MQTTHandler {

    precision(a) {
        if (!isFinite(a)) return 0;
        var e = 1, p = 0;
        while (Math.round(a * e) / e !== a) { e *= 10; p++; }
        return p;
    }

    //
    async handleProtocol(str_Protocol) {
        try {

            
           //mqttSender.sendData(104,"data")
            // loggers.MqttProtocolLogger.info(`protocol : ${str_Protocol} recieved from device ${strResberryPi}`);


            const unWantedProtocols = [
                "ACK_DisableCom".toLowerCase(),
                "ACK_EnableCom".toLowerCase(),
                "Hamster Pro20 not found".toLowerCase(),
                "ACK_Disconnected".toLowerCase(),
                'ack_',
                'nack_'
            ]
            if (str_Protocol == "" ||
                unWantedProtocols.some(el => str_Protocol.toLowerCase().includes(el) || str_Protocol.toLowerCase().startsWith(el))) {
                return;
            }

            if (str_Protocol.toLowerCase() == "Disconnected".toLowerCase()) {
                return;
            }
            var datasend = ReportFdc.report(str_Protocol)
            
        } catch (error) {
            loggers.MqttProtocolLogger.error(`${error} recieved in calibDecider function from device : ${strResberryPi}`)
            throw new Error(error)
        }

    }

}

module.exports = MQTTHandler;