const onMessage = data => {
  lastActivity = Date.now();

  const packet = toBuffer(
    style === "dom" && data && data.data !== undefined
      ? data.data
      : data
  );

  console.error(
    "[MQTT-WS-DIAG]",
    "length:", packet.length,
    "firstByte:", packet.length
      ? "0x" + packet[0].toString(16).padStart(2, "0")
      : "empty"
  );

  readable.write(packet);
};
