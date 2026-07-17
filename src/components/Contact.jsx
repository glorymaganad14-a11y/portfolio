import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', msg: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Message:", form);
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: '', email: '', msg: '' });
  };

  return (
    <section id="contact" className="py-16 px-4 bg-black">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold mb-8 text-center text-white">Get In Touch</h2>
        <p className="text-center text-white/80 mb-12 max-w-xl mx-auto">
          Feel free to reach out anytime!
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6 text-white/90">
            <div className="flex items-center gap-3">
              <span className="text-xl">📍</span>
              <span>Prk 5, San Isidro La Filipina, Tagum City, Davao del Norte, Philippines</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xl">📧</span>
              <a href="mailto:glorymaganad14@gmail.com" className="text-pink-400 hover:underline font-medium">glorymaganad14@gmail.com</a>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xl">🔗</span>
              <div className="flex gap-4">
                <a href="#" className="text-pink-400 hover:underline font-medium">GitHub</a>
                <a href="#" className="text-pink-400 hover:underline font-medium">Facebook</a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1 text-white">Full Name</label>
              <input
                type="text" id="name" name="name"
                value={form.name}
                onChange={e => setForm({...form, name: e.target.value})}
                required
                className="w-full px-4 py-2 rounded-lg border border-pink-700/50 bg-black text-white focus:ring-2 focus:ring-pink-500 outline-none"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1 text-white">Email</label>
              <input
                type="email" id="email" name="email"
                value={form.email}
                onChange={e => setForm({...form, email: e.target.value})}
                required
                className="w-full px-4 py-2 rounded-lg border border-pink-700/50 bg-black text-white focus:ring-2 focus:ring-pink-500 outline-none"
              />
            </div>
            <div>
              <label htmlFor="msg" className="block text-sm font-medium mb-1 text-white">Message</label>
              <textarea
                id="msg" name="msg" rows={4}
                value={form.msg}
                onChange={e => setForm({...form, msg: e.target.value})}
                required
                className="w-full px-4 py-2 rounded-lg border border-pink-700/50 bg-black text-white focus:ring-2 focus:ring-pink-500 outline-none resize-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-pink-600 text-white rounded-lg font-medium hover:bg-pink-700 transition-colors"
            >
              Send Message
            </button>
            {sent && <p className="text-center text-pink-400 text-sm font-medium">Message sent successfully!</p>}
          </form>
        </div>
      </div>
    </section>
  );
}