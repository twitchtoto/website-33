'use client';

export default function PoweredByAI() {
  const aiServices = [
    {
      name: "ChatGPT",
      logo: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTE2LjUsIDEyYzAsIDIuNDgxLTIuMDE5LCA0LjUtNC41LCA0LjVzLTQuNS0yLjAxOS00LjUtNC41IDIuMDE5LTQuNSA0LjUtNC41IDQuNSAyLjAxOSA0LjUgNC41eiIgZmlsbD0iIzc0YWE5YyIvPgo8cGF0aCBkPSJNMTIsIDdhNSA1IDAgMCAwIDAgMTBBNSA1IDAgMCAwIDEyIDd6IiBmaWxsPSJub25lIiBzdHJva2U9IiM3NGFhOWMiIHN0cm9rZS13aWR0aD0iMiIvPgo8L3N2Zz4=",
      url: "https://openai.com/chatgpt",
      alt: "ChatGPT by OpenAI"
    },
    {
      name: "Grok",
      logo: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9IiMxZGEwZjIiIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTUgNUgxMVYxMUg1VjVaTTEzIDVIMTlWMTFIMTNWNVpNNSAxM0gxMVYxOUg1VjEzWk0xMyAxM0gxOVYxOUgxM1YxM1oiLz4KPC9zdmc+",
      url: "https://grok.x.ai/",
      alt: "Grok by xAI"
    },
    {
      name: "DeepSeek",
      logo: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9IiM0Yjc2ODgiIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJsNC4yNCA2LjE4TDI0IDEybC02IDE2TDEyIDIyTDYgMThMMCAzMWw4LjI0LTYuMThMMTIgMnoiLz4KPC9zdmc+",
      url: "https://www.deepseek.com/",
      alt: "DeepSeek AI"
    }
  ];

  return (
    <div className="mt-12 w-full">
      <h3 className="text-lg font-medium text-neutral-300 dark:text-neutral-200 mb-8 transition-colors duration-300 text-center">
        Powered by
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {aiServices.map((service) => (
          <a
            key={service.name}
            href={service.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3 px-4 py-6 rounded-lg hover:bg-white/5 dark:hover:bg-neutral-800/50 transition-all duration-300 text-center"
            title={service.alt}
          >
            <div className="w-12 h-12 flex items-center justify-center mb-2">
              <img
                src={service.logo}
                alt={service.alt}
                className="w-full h-full object-contain filter brightness-0 invert opacity-60 group-hover:opacity-90 transition-opacity duration-300"
              />
            </div>
            <span className="text-sm font-medium text-neutral-400 group-hover:text-neutral-200 transition-colors duration-300">
              {service.name}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
