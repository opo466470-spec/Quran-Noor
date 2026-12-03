import { SpeechRecognition } from '@capacitor-community/speech-recognition';

window.NoorMic = {
  listener: null,
  async start(onText) {
    const available = await SpeechRecognition.available();
    if (!available.available) throw new Error('التعرف على الصوت غير متاح في الجهاز');
    let permission = await SpeechRecognition.checkPermissions();
    if (permission.speechRecognition !== 'granted') {
      permission = await SpeechRecognition.requestPermissions();
    }
    if (permission.speechRecognition !== 'granted') {
      throw new Error('يجب السماح باستخدام الميكروفون');
    }
    if (this.listener) { await this.listener.remove(); this.listener = null; }
    let previous = '';
    this.listener = await SpeechRecognition.addListener('partialResults', data => {
      const current = String(data.matches?.[0] || '').trim();
      if (!current) return;
      let fresh = current;
      if (previous && current.startsWith(previous)) fresh = current.slice(previous.length).trim();
      if (current === previous) fresh = '';
      previous = current;
      if (fresh) onText(fresh);
    });
    await SpeechRecognition.start({
      language: 'ar-SA',
      maxResults: 1,
      partialResults: true,
      popup: false
    });
  },
  async stop() {
    try { await SpeechRecognition.stop(); } catch (e) {}
    if (this.listener) { await this.listener.remove(); this.listener = null; }
  }
};
