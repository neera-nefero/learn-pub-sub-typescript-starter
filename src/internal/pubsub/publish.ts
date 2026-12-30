import { type ConfirmChannel } from "amqplib";

export async function publishJSON<T>(
    ch: ConfirmChannel,
    exchange: string,
    routingKey: string,
    value: T,
): Promise<void> {
    const bufferJSONValue = Buffer.from(JSON.stringify(value));

    return new Promise((resolve, reject) => {
        ch.publish(
            exchange,
            routingKey,
            bufferJSONValue,
            { contentType: "application/json" },
            (err) => {
                if (err !== null) {
                    reject(new Error("Message was NACKed by the broker"));
                } else {
                    resolve();
                }
            },
        );
    });
}