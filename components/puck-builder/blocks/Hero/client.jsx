import HeroComponent from "./Hero.jsx";
import { heroRenderFields } from "./render-fields.js";

export const Hero = {
  fields: heroRenderFields,
  render: HeroComponent,
};

export default Hero;
