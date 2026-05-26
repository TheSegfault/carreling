/* global React, ReactDOM */
const { useState, useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "terre",
  "heroVariant": "editorial",
  "beforeAfterMode": "slider",
  "fontDisplay": "instrument"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = window.useTweaks ? window.useTweaks(TWEAK_DEFAULTS) : [TWEAK_DEFAULTS, () => {}];

  useEffect(() => {
    document.body.setAttribute("data-palette", t.palette || "terre");
    document.body.setAttribute("data-font", t.fontDisplay);
  }, [t.palette, t.fontDisplay]);

  return (
    <>
      <window.Nav />
      <window.Hero variant={t.heroVariant} />
      <window.Strip />
      <window.Services />
      <window.Gallery mode={t.beforeAfterMode} />
      <window.Stats />
      <window.Contact />
      <window.Footer />

      {window.TweaksPanel && (
        <window.TweaksPanel title="Tweaks">
          <window.TweakSection title="Palette">
            <window.TweakSelect
              label="Couleur dominante"
              value={t.palette}
              onChange={(v) => setTweak("palette", v)}
              options={[
                { value: "terre", label: "Terre · Terracotta" },
                { value: "stone", label: "Pierre · Mousse" },
                { value: "slate", label: "Ardoise · Bleu" },
              ]}
            />
          </window.TweakSection>

          <window.TweakSection title="Avant / Après">
            <window.TweakRadio
              label="Mode de présentation"
              value={t.beforeAfterMode}
              onChange={(v) => setTweak("beforeAfterMode", v)}
              options={[
                { value: "slider", label: "Slider" },
                { value: "side",   label: "Côte à côte" },
                { value: "hover",  label: "Survol" },
              ]}
            />
          </window.TweakSection>

          <window.TweakSection title="Hero">
            <window.TweakRadio
              label="Mise en page"
              value={t.heroVariant}
              onChange={(v) => setTweak("heroVariant", v)}
              options={[
                { value: "editorial",  label: "Éditorial" },
                { value: "full-bleed", label: "Pleine page" },
              ]}
            />
          </window.TweakSection>
        </window.TweaksPanel>
      )}
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
