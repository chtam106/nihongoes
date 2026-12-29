const PNG_SIGNATURE = '89504e470d0a1a0a';

/** What a picture file really is, whatever its name says, with its size in pixels. */
export function readPicture(data: Buffer) {
  if (data.subarray(0, 8).toString('hex') === PNG_SIGNATURE) {
    return {
      extension: 'png',
      width: data.readUInt32BE(16),
      height: data.readUInt32BE(20)
    };
  }

  if (data.readUInt16BE(0) === 0xffd8) {
    let offset = 2;

    while (offset + 9 <= data.length) {
      const marker = data.readUInt16BE(offset);

      // The frame header (SOF0 to SOF15) holds the size; C4, C8 and CC are other segments.
      if (marker >= 0xffc0 && marker <= 0xffcf && ![0xffc4, 0xffc8, 0xffcc].includes(marker)) {
        return {
          extension: 'jpg',
          width: data.readUInt16BE(offset + 7),
          height: data.readUInt16BE(offset + 5)
        };
      }

      offset += 2 + data.readUInt16BE(offset + 2);
    }
  }

  throw new Error('Neither a PNG nor a JPEG picture');
}
