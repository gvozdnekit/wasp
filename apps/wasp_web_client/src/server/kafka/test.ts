const { Kafka } = require('kafkajs')


export const consumerConnection = async (cb: (msg: string) => void) => {
    const kafka = new Kafka({
        clientId: 'my-app',
        brokers: ['localhost:29092'],
    })

    const consumer = kafka.consumer({ groupId: 'test-group' })

    await consumer.connect()
    await consumer.subscribe({ topic: 'test', fromBeginning: true })

    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            console.warn("123123123123123213123132")
            console.log({
                value: message.value.toString(),
                topic: topic,
                partition: partition,
            })
            cb(message.value)
        },
    })
}