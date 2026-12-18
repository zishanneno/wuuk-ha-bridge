import { PushReceiver } from '@eneris/push-receiver';

export function createPushReceiver(config: ConstructorParameters<typeof PushReceiver>[0]): PushReceiver {
  const receiver = new PushReceiver(config);
  // @eneris/push-receiver 4.4.0 calls destroy() on every retry. It rejects
  // the current whenReady promise and replaces it, even though connect()
  // waits on a separate event. Observe each cancellation before teardown.
  const destroy = receiver.destroy.bind(receiver);
  receiver.destroy = () => {
    void receiver.whenReady.catch(() => undefined);
    destroy();
  };
  return receiver;
}
