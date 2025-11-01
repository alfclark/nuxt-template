import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineNuxtConfig({
  css: ["@/assets/tailwind.css"],

  vite: {
    plugins: [tailwindcss(), tsconfigPaths()],
  },

  modules: ["shadcn-nuxt", "@vueuse/nuxt", "@nuxt/fonts"],
  shadcn: {
    /**
     * Prefix for all the imported component
     */
    prefix: "",
    /**
     * Directory that the component lives in.
     * @default "@/components/ui"
     */
    componentDir: "@/components/ui",
  },
});
