codexPlus.extension((ctx) => {
  ctx.effect(() => {
    const style = document.createElement("style");
    style.id = "codex-plus-ext-rainbow-sidebar-active-style";
    style.setAttribute("data-codex-plus-ext", "rainbow-sidebar-active");
    style.textContent = `
      @keyframes codexpp-rainbow-sidebar-title-flow {
        0% { background-position: 0% 50%; }
        100% { background-position: 300% 50%; }
      }

      #app-shell-sidebar [data-app-action-sidebar-thread-row][data-sidebar-indicator="working"] span[data-marquee-content="true"] {
        background-image: linear-gradient(
          90deg,
          #ff4d6d 0%,
          #ff9f1c 18%,
          #ffe66d 34%,
          #7ae582 50%,
          #4cc9f0 68%,
          #7b61ff 84%,
          #ff4d6d 100%
        );
        background-size: 300% 100%;
        background-position: 0% 50%;
        background-clip: text;
        -webkit-background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
        animation: codexpp-rainbow-sidebar-title-flow 3.2s linear infinite;
      }

      #app-shell-sidebar [data-app-action-sidebar-thread-row][data-sidebar-indicator="working"] span[data-marquee-content="true"] * {
        color: inherit;
        -webkit-text-fill-color: inherit;
      }

      @media (prefers-reduced-motion: reduce) {
        #app-shell-sidebar [data-app-action-sidebar-thread-row][data-sidebar-indicator="working"] span[data-marquee-content="true"] {
          animation: none;
        }
      }
    `;
    document.head.append(style);
    return () => style.remove();
  });
});
