const { Kafka } = require('kafkajs');

// Create Kafka client configuration
const kafka = new Kafka({
    clientId: 'nodejs-producer', // Unique client identifier
    brokers: ['localhost:29092'], // Array of Kafka brokers
});

// Create producer instance
const producer = kafka.producer();

const produceMessage = async () => {

    try {
        // Connect to Kafka
        await producer.connect();
        console.log('Connected to Kafka');

        // Send message to topic
        const result = await producer.send({
            topic: 'test', // Target topic name
            messages: [
                {
                    key: 'message-key', // Optional partition key
                    value: JSON.stringify({ event: 'user_created', date: new Date().toString() }), // Message content
                }
            ],
        });

        console.log('Message sent successfully:', result);
    } catch (error) {
        console.error('Error:', error);
    } finally {
        // Disconnect producer
        await producer.disconnect();
        console.log('Disconnected from Kafka');
    }
};

setInterval(produceMessage, 5000);