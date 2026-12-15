import * as http from "node:http";

export const waitForDrain = (res: http.ServerResponse, onClose: () => void) =>
  new Promise<void>((resolve) => {
    // cleanup listeners
    const cleanup = () => {
      res.off("drain", handleDrain);
      res.off("close", handleClose);
    };

    // cleanup and resolve
    const handleDrain = () => {
      cleanup();
      resolve();
    };

    // cleanup, close, and resolve
    const handleClose = () => {
      cleanup();
      onClose();
      resolve();
    };

    // register listeners
    res.once("drain", handleDrain);
    res.once("close", handleClose);
  });
