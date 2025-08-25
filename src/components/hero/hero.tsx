import React from "react";
import { ArrowRight, Play } from "lucide-react";
import { useTranslation } from "react-i18next";

const Hero: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section
      id="home"
      className="pt-16 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900 min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              {t("hero.title")}
              <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
                {" "}
                {t("hero.titleHighlight")}
              </span>{" "}
              {t("hero.titleEnd")}
            </h1>

            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              {t("hero.description")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                {t("hero.enrollButton")}
                <ArrowRight className="h-5 w-5" />
              </button>

              <button className="border-2 border-border text-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:border-red-500 hover:text-red-500 transition-all duration-300 flex items-center justify-center gap-2">
                <Play className="h-5 w-5" />
                {t("hero.watchVideo")}
              </button>
            </div>
          </div>
          <div>
            <img
              src="https://kalina-sm.ru/wp-content/uploads/2021/02/115.gif"
              alt="hero"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
