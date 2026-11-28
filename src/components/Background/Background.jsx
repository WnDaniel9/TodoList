import "./Background.css";

// Bolas de luz na cor de destaque escolhida, pulsando devagar atrás do conteúdo
const Background = () => (
  <div className="bg" aria-hidden="true">
    <div className="orb orb-a" />
    <div className="orb orb-b" />
    <div className="orb orb-c" />
    <div className="orb orb-d" />
  </div>
);

export default Background;
