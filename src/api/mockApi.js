export function askJarvis(text) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        reply: "System online. How can I assist you?",
        audio: "assets/sounds/demo_voice.mp3"
      });
    }, 1000);
  });
}
