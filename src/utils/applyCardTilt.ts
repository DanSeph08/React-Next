export const applyCardTilt = (cardElement: HTMLElement, areaElement: HTMLElement) => {
  if (!cardElement || !areaElement) return;

  let animationFrame: number;

  const handlePointerMove = (e: PointerEvent) => {
    const bounds = areaElement.getBoundingClientRect();
    const mouseX = e.clientX - bounds.left;
    const mouseY = e.clientY - bounds.top;
    const centerX = bounds.width / 2;
    const centerY = bounds.height / 2;

    const rotateX = ((mouseY - centerY) / centerY) * 20;
    const rotateY = ((mouseX - centerX) / centerX) * -20;

    const shadowOffsetX = ((mouseX - centerX) / centerX) * -20;
    const shadowOffsetY = ((mouseY - centerY) / centerY) * -20;

    cardElement.style.setProperty("--shadow-x", `${shadowOffsetX}px`);
    cardElement.style.setProperty("--shadow-y", `${shadowOffsetY}px`);

    cardElement.style.setProperty("--mouse-x", `${mouseX}px`);
    cardElement.style.setProperty("--mouse-y", `${mouseY}px`);

    cancelAnimationFrame(animationFrame);
    animationFrame = requestAnimationFrame(() => {
      cardElement.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    });
  };

  const resetTransform = () => {
    cardElement.style.setProperty("--shadow-x", `0px`);
    cardElement.style.setProperty("--shadow-y", `0px`);
    cardElement.style.transition = "transform 0.6s ease-out";
    cardElement.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
    setTimeout(() => {
      cardElement.style.transition = "transform 0.05s ease";
    }, 600);
  };

  areaElement.addEventListener("pointermove", handlePointerMove);
  areaElement.addEventListener("pointerleave", resetTransform);

  return () => {
    areaElement.removeEventListener("pointermove", handlePointerMove);
    areaElement.removeEventListener("pointerleave", resetTransform);
  };
};
