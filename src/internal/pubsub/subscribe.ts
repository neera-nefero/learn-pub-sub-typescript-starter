import amqp, { type Channel } from "amqplib";
import { SimpleQueueType, declareAndBind } from "./consume.js";

export async function subscribeJSON<T>(
    conn: amqp.ChannelModel,
    exchange: string,
    queueName: string,
    key: string,
    queueType: SimpleQueueType,
    handler: (data: T) => void,
): Promise<void> {
    const [channel, queue] = await declareAndBind(conn, exchange, queueName, key, queueType);
    await channel.consume(queue.queue, (msg: amqp.ConsumeMessage | null) => {
        if (msg === null) return;

        const msgString = msg.content.toString();
        handler(JSON.parse(msgString));
        channel.ack(msg);
    });
}