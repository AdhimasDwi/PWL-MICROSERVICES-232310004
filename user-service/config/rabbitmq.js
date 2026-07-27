const amqp = require("amqplib");

class RabbitMQConsumer {
  constructor() {
    this.connection = null;
    this.channel = null;
  }

  async connect() {
    try {
      this.connection = await amqp.connect(process.env.RABBITMQ_URL || "amqp://localhost");
      this.channel = await this.connection.createChannel();
      console.log("✓ Connected to RabbitMQ (consumer)");
      return true;
    } catch (error) {
      console.error("✗ Failed to connect to RabbitMQ:", error.message);
      return false;
    }
  }

  async consumeQueue(queueName, callback) {
    try {
      if (!this.channel) {
        await this.connect();
      }

      await this.channel.assertQueue(queueName, {
        durable: true,
      });

      console.log(`✓ Listening on queue "${queueName}"...`);

      this.channel.consume(queueName, (msg) => {
        if (msg !== null) {
          const content = JSON.parse(msg.content.toString());
          callback(content);
          this.channel.ack(msg);
        }
      });
    } catch (error) {
      console.error("✗ Error consuming queue:", error.message);
    }
  }
}

module.exports = new RabbitMQConsumer();