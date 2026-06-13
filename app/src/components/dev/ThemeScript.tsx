import Script from 'next/script'
import { THEMES, STORAGE_KEY } from './themes'

const themeMap = Object.fromEntries(THEMES.map((t) => [t.id, t.vars]))

const scriptContent = `(function(){
  try {
    var id = localStorage.getItem('${STORAGE_KEY}') || 'navy-orange';
    var themes = ${JSON.stringify(themeMap)};
    var vars = themes[id] || themes['navy-orange'];
    var root = document.documentElement;
    Object.keys(vars).forEach(function(k){ root.style.setProperty(k, vars[k]); });
  } catch(e){}
})();`

export function ThemeScript() {
  return (
    <Script
      id="nasl-theme-script"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{ __html: scriptContent }}
    />
  )
}
