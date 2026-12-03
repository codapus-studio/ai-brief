export const blog = {
  "name": "AI Brief",
  "scope": "AI engineering news and deep dives",
  "description": "Independent coverage of AI infrastructure, agent runtimes and evaluation, written for engineers who build and operate production systems.",
  "theme": "ai",
  "origin": "https://codapus-studio.github.io",
  "sibling": {
    "name": "Quantum Brief",
    "url": "https://codapus-studio.github.io/quantum-brief/"
  }
} as const;
export const xml = (s:string) => s.replace(/[&<>"']/g,(c)=>({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&apos;',
}[c] ?? c));
