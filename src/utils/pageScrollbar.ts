export function installPageScrollbar() {
  if (document.querySelector(".sf-page-scrollbar")) return;

  const track = document.createElement("div");
  const thumb = document.createElement("div");
  track.className = "sf-page-scrollbar";
  track.setAttribute("aria-hidden", "true");
  thumb.className = "sf-page-scrollbar-thumb";
  track.append(thumb);
  document.body.append(track);
  document.documentElement.classList.add("sf-page-scroll-active");

  const thumbHeight = 36;
  let dragOffset: number | null = null;
  let hideTimer = 0;

  const showScrollbar = () => {
    track.classList.add("is-visible");
    window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => track.classList.remove("is-visible"), 900);
  };

  const update = () => {
    const scroller = document.scrollingElement || document.documentElement;
    const maxScroll = scroller.scrollHeight - window.innerHeight;
    const maxThumbTop = Math.max(0, track.clientHeight - thumbHeight);
    thumb.style.transform = `translateY(${maxScroll > 0 ? (window.scrollY / maxScroll) * maxThumbTop : 0}px)`;
  };

  const scrollToPointer = (clientY: number, offset: number) => {
    const scroller = document.scrollingElement || document.documentElement;
    const maxScroll = scroller.scrollHeight - window.innerHeight;
    const maxThumbTop = Math.max(0, track.clientHeight - thumbHeight);
    const thumbTop = Math.min(
      maxThumbTop,
      Math.max(0, clientY - track.getBoundingClientRect().top - offset),
    );
    window.scrollTo({ top: maxThumbTop > 0 ? (thumbTop / maxThumbTop) * maxScroll : 0 });
  };

  track.addEventListener("pointerdown", (event) => {
    showScrollbar();
    if (event.target === thumb) {
      dragOffset = event.clientY - thumb.getBoundingClientRect().top;
    } else {
      dragOffset = thumbHeight / 2;
      scrollToPointer(event.clientY, dragOffset);
    }
    track.setPointerCapture(event.pointerId);
  });
  track.addEventListener("pointermove", (event) => {
    if (dragOffset !== null) {
      showScrollbar();
      scrollToPointer(event.clientY, dragOffset);
    }
  });
  const stopDragging = () => {
    dragOffset = null;
  };
  track.addEventListener("pointerup", stopDragging);
  track.addEventListener("pointercancel", stopDragging);
  window.addEventListener("scroll", () => {
    update();
    showScrollbar();
  }, { passive: true });
  window.addEventListener("resize", update);
  const resizeObserver = new ResizeObserver(update);
  resizeObserver.observe(document.documentElement);
  if (document.body) resizeObserver.observe(document.body);
  new MutationObserver(update).observe(document.body, {
    childList: true,
    characterData: true,
    subtree: true,
  });
  update();
}
