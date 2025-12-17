import React, { useState } from 'react';

import { preview } from '../assets';
import { getRandomPrompt } from '../utils';
import { FormField, Loader } from '../components';
import { Download } from 'lucide-react';

// if someone add wrong prompt and try to generate image
const BLOCKED_WORDS = [
  'sex', 'sexual', 'nude', 'naked', 'porn', 'xxx',
  'boobs', 'breasts', 'penis', 'vagina', 'fuck'
];

const hasBlockedWord = (text) => {
  const lower = text.toLowerCase();
  return BLOCKED_WORDS.some(word => lower.includes(word));
};


// replace old prompt with new prompt
const SAFE_REPLACEMENT_PROMPT =
  'A realistic blackboard classroom scene, with white chalk handwriting that reads: ‘shame on yourself’. The chalk text should look hand-written, slightly dusty, and natural, with a dark matte blackboard background and soft lighting.';


const CreatePost = () => {
  const [form, setForm] = useState({
    name: '',
    prompt: '',
    photo: '',
  });

  const [generatingImg, setGeneratingImg] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSurpriseMe = () => {
    const randomPrompt = getRandomPrompt(form.prompt);
    setForm({ ...form, prompt: randomPrompt });
  };

  const generateImage = async () => {
  if (!form.prompt) {
    alert('Please provide a prompt');
    return;
  }

  // 🔁 Replace prompt if blocked words found
  const finalPrompt = hasBlockedWord(form.prompt)
    ? SAFE_REPLACEMENT_PROMPT
    : form.prompt;

  try {
    setGeneratingImg(true);

    const response = await fetch(
      'https://own-ai.onrender.com/api/v1/generateImage',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: finalPrompt }),
      }
    );

    const { data } = await response.json();

    setForm({
      ...form,
      photo: `data:image/jpeg;base64,${data.photo}`,
    });
  } catch (err) {
    alert(err);
  } finally {
    setGeneratingImg(false);
  }
};

  const downloadImage = () => {
    if (!form.photo) return;

    const link = document.createElement('a');
    link.href = form.photo; 
    link.download = `nyxel-ai-${Date.now()}.jpg`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="w-full px-6 py-12 text-white">
      {/* HEADER */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-wide">
          Create with <span className="text-cyan-400">Nyxel-AI</span>
        </h1>
        <p className="mt-3 text-gray-300 max-w-xl mx-auto">
          Generate futuristic AI images using powerful imagination.
        </p>
      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* LEFT */}
        <div className="flex flex-col gap-6">
          <FormField
            labelName="Your Name"
            type="text"
            name="name"
            placeholder="John Doe"
            value={form.name}
            handleChange={handleChange}
          />

          <FormField
            labelName="AI Prompt"
            type="text"
            name="prompt"
            placeholder="A cyberpunk city glowing at night..."
            value={form.prompt}
            handleChange={handleChange}
            isSurpriseMe
            handleSurpriseMe={handleSurpriseMe}
          />

          {/* BUTTON ROW */}
          <div className="flex gap-4">
            {/* GENERATE */}
            <button
              type="button"
              onClick={generateImage}
              className="
                flex-1 py-3 rounded-lg
                font-semibold text-black text-lg
                bg-gradient-to-r from-cyan-400 to-blue-500
                transition-all duration-200
                hover:scale-[1.03]
                focus:outline-none
                focus:ring-2 focus:ring-cyan-400
              "
            >
              {generatingImg ? 'Generating...' : 'Generate Image'}
            </button>

            {/* DOWNLOAD (only when image exists) */}
            {form.photo && (
              <button
                type="button"
                onClick={downloadImage}
                className="
                  px-4 rounded-lg
                  bg-black/40 border border-cyan-500/40
                  text-cyan-300
                  hover:bg-black/60 hover:scale-105
                  transition-all duration-200
                  focus:outline-none
                  focus:ring-2 focus:ring-cyan-400
                "
                title="Download image"
              >
                <Download size={22} />
              </button>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative h-[360px] rounded-xl bg-black/40 border border-cyan-500/30 flex items-center justify-center">
          {form.photo ? (
            <img
              src={form.photo}
              alt={form.prompt}
              className="w-full h-full object-contain rounded-xl"
            />
          ) : (
            <img
              src={preview}
              alt="preview"
              className="w-2/3 opacity-40"
            />
          )}

          {generatingImg && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-xl">
              <Loader />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CreatePost;
