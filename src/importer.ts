export const f = async () => {
  const msg = await import("./message.js");
  return msg.message;
};
