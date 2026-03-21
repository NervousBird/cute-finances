import type { User } from "~/types/user"
import { changeHexColor } from "./colorediting"

export const typefaces = [
  "Montserrat",
  "Sono",
  "Chango",
  "Sour Gummy",
  "Fira Code",
  "Delius",
  "Yellowtail",
  "Nunito",
  "Playfair Display",
  "Bitcount Prop Single Ink",
  "Smooch Sans",
  "Bungee",
  "Orbitron",
  "Cinzel",
  "Shadows Into Light",
]

export let userSettings = {
  id: "",
  displayName: "guest",
  fontType1: "Delius",
  fontType2: "Sour Gummy",
  fontSize1: 14,
  fontSize2: 16,
  fontWeight1: 600,
  fontWeight2: 700,
  button: 20,
  element: 10,
  fontColor: "#0f0500",
  fontHighlight: "#ff5ce9",
  backgroundMain1: "#e6ecef",
  backgroundMain2: "#e3c8e5",
  background1: "#a5bee4",
  background2: "#afade1",
  background3: "#d9c4c4",
  background4: "#c6c6dd",
  color1: "#ff9e9e",
  color2: "#fed795",
  color3: "#abd694",
  color4: "#9cafe8",
  button1: "#f24a4a",
  button2: "#eed86d",
  button3: "#9fdb85",
  button4: "#aeaaf3",
}

export function updateSettings(data: User) {
  userSettings = data
  // run firestore call here
  applyUserSettings()
}

export function applyUserSettings() {
  // map through all the settings and make sure they're applied with the correct settings
  const settingsValues = Object.values(userSettings) as string[]
  const settingsKeys = Object.keys(userSettings) as string[]

  settingsKeys.forEach((key, index) => {
    const data = settingsValues[index]
    let light = ""
    let dark = ""
    if(typeof(data) === "string" && data.includes("#")) {
      light = changeHexColor(data, 10)
      dark = changeHexColor(data, -10)
    }

    switch(key) {
      case "fontType1":
        document.documentElement.style.setProperty("--font-main", data)
        break
      case "fontType2":
        document.documentElement.style.setProperty("--font-title", data)
        break
      case "fontSize1":
        document.documentElement.style.setProperty("--font-size", `${data}px`)
        break
      case "fontSize2":
        document.documentElement.style.setProperty("--font-title-size", `${data}px`)
        break
      case "fontWeight1":
        document.documentElement.style.setProperty("--font-main-weight", data)
        break
      case "fontWeight2":
        document.documentElement.style.setProperty("--font-title-weight", data)
        break
      case "button":
        document.documentElement.style.setProperty("--border-button", `${data}px`)
        break
      case "element":
        document.documentElement.style.setProperty("--border-element", `${data}px`)
        break
      case "fontColor":
        document.documentElement.style.setProperty("--color-font", data)
        break
      case "fontHighlight":
        document.documentElement.style.setProperty("--color-font-highlight", data)
        break
      case "backgroundMain1":
        document.documentElement.style.setProperty("--color-background-main1", data)
        break
      case "backgroundMain2":
        document.documentElement.style.setProperty("--color-background-main2", data)
        break
      case "background1":
        document.documentElement.style.setProperty("--color-background1", data)
        document.documentElement.style.setProperty("--color-background1-light", light)
        document.documentElement.style.setProperty("--color-background1-dark", dark)
        break
      case "background2":
        document.documentElement.style.setProperty("--color-background2", data)
        document.documentElement.style.setProperty("--color-background2-light", light)
        document.documentElement.style.setProperty("--color-background2-dark", dark)
        break
      case "background3":
        document.documentElement.style.setProperty("--color-background3", data)
        document.documentElement.style.setProperty("--color-background3-light", light)
        document.documentElement.style.setProperty("--color-background3-dark", dark)
        break
      case "background4":
        document.documentElement.style.setProperty("--color-background4", data)
        document.documentElement.style.setProperty("--color-background4-light", light)
        document.documentElement.style.setProperty("--color-background4-dark", dark)
        break
      case "color1":
        document.documentElement.style.setProperty("--color-color1", data)
        document.documentElement.style.setProperty("--color-color1-light", light)
        document.documentElement.style.setProperty("--color-color1-dark", dark)
        break
      case "color2":
        document.documentElement.style.setProperty("--color-color2", data)
        document.documentElement.style.setProperty("--color-color2-light", light)
        document.documentElement.style.setProperty("--color-color2-dark", dark)
        break
      case "color3":
        document.documentElement.style.setProperty("--color-color3", data)
        document.documentElement.style.setProperty("--color-color3-light", light)
        document.documentElement.style.setProperty("--color-color3-dark", dark)
        break
      case "color4":
        document.documentElement.style.setProperty("--color-color4", data)
        document.documentElement.style.setProperty("--color-color4-light", light)
        document.documentElement.style.setProperty("--color-color4-dark", dark)
        break
      case "button1":
        document.documentElement.style.setProperty("--color-button1", data)
        document.documentElement.style.setProperty("--color-button1-light", light)
        document.documentElement.style.setProperty("--color-button1-dark", dark)
        break
      case "button2":
        document.documentElement.style.setProperty("--color-button2", data)
        document.documentElement.style.setProperty("--color-button2-light", light)
        document.documentElement.style.setProperty("--color-button2-dark", dark)
        break
      case "button3":
        document.documentElement.style.setProperty("--color-button3", data)
        document.documentElement.style.setProperty("--color-button3-light", light)
        document.documentElement.style.setProperty("--color-button3-dark", dark)
        break
      case "button4":
        document.documentElement.style.setProperty("--color-button4", data)
        document.documentElement.style.setProperty("--color-button4-light", light)
        document.documentElement.style.setProperty("--color-button4-dark", dark)
        break
    }
  })
}

export let settingsPresets = [
  {
    id: "",
    displayName: "Default",
    fontType1: "Delius",
    fontType2: "Sour Gummy",
    fontSize1: 14,
    fontSize2: 16,
    fontWeight1: 600,
    fontWeight2: 700,
    button: 20,
    element: 10,
    fontColor: "#0f0500",
    fontHighlight: "#ff5ce9",
    backgroundMain1: "#e6ecef",
    backgroundMain2: "#e3c8e5",
    background1: "#a5bee4",
    background2: "#afade1",
    background3: "#d9c4c4",
    background4: "#c6c6dd",
    color1: "#ff9e9e",
    color2: "#fed795",
    color3: "#abd694",
    color4: "#9cafe8",
    button1: "#f24a4a",
    button2: "#eed86d",
    button3: "#9fdb85",
    button4: "#aeaaf3",
  },
  {
    id: "",
    displayName: "Retro",
    fontType1: "Fira Code",
    fontType2: "Montserrat",
    fontSize1: 14,
    fontSize2: 16,
    fontWeight1: 600,
    fontWeight2: 700,
    button: 0,
    element: 0,
    fontColor: "#0f0500",
    fontHighlight: "#fe9634",
    backgroundMain1: "#e9e9f1",
    backgroundMain2: "#f3b891",
    background1: "#e9b381",
    background2: "#bbc6dd",
    background3: "#d9c4c4",
    background4: "#e8dbd3",
    color1: "#ecb6b6",
    color2: "#eed5aa",
    color3: "#c6e1b7",
    color4: "#d6d9e0",
    button1: "#f24a4a",
    button2: "#eed86d",
    button3: "#9fdb85",
    button4: "#c7d3dc",
  },
  {
    id: "",
    displayName: "Elegance",
    fontType1: "Delius",
    fontType2: "Yellowtail",
    fontSize1: 14,
    fontSize2: 18,
    fontWeight1: 500,
    fontWeight2: 500,
    button: 0,
    element: 0,
    fontColor: "#220d02",
    fontHighlight: "#f3ab68",
    backgroundMain1: "#efe5dc",
    backgroundMain2: "#edcece",
    background1: "#e5cdd7",
    background2: "#e5cdd7",
    background3: "#d9c4c4",
    background4: "#e8dbd3",
    color1: "#ffd1da",
    color2: "#f3ddc9",
    color3: "#d7eacd",
    color4: "#e4e7ec",
    button1: "#f59e9e",
    button2: "#ecdf9d",
    button3: "#c1e8b0",
    button4: "#d9e7f2",
  },
  {
    id: "",
    displayName: "Earthen",
    fontType1: "Nunito",
    fontType2: "Playfair Display",
    fontSize1: 14,
    fontSize2: 20,
    fontWeight1: 700,
    fontWeight2: 800,
    button: 0,
    element: 0,
    fontColor: "#1d0502",
    fontHighlight: "#ffdd00",
    backgroundMain1: "#dcd1c1",
    backgroundMain2: "#f0ecd1",
    background1: "#89b389",
    background2: "#e2bf98",
    background3: "#d9c4c4",
    background4: "#b5bf8d",
    color1: "#cabb86",
    color2: "#c4d6a4",
    color3: "#a6d2a3",
    color4: "#add2be",
    button1: "#e19494",
    button2: "#d0ce90",
    button3: "#85bc93",
    button4: "#bad8bf",
  },
  {
    id: "",
    displayName: "Dark Mode",
    fontType1: "Fira Code",
    fontType2: "Bungee",
    fontSize1: 14,
    fontSize2: 20,
    fontWeight1: 700,
    fontWeight2: 800,
    button: 10,
    element: 10,
    fontColor: "#e7eeee",
    fontHighlight: "#ffdd00",
    backgroundMain1: "#17162c",
    backgroundMain2: "#1c2230",
    background1: "#25252d",
    background2: "#25252d",
    background3: "#25252d",
    background4: "#1b1b1d",
    color1: "#3f3135",
    color2: "#454738",
    color3: "#3a4b3b",
    color4: "#171717",
    button1: "#6e0c0c",
    button2: "#646117",
    button3: "#1f4c2a",
    button4: "#313235",
  },
  {
    id: "",
    displayName: "temp",
    fontType1: "Montserrat",
    fontType2: "Montserrat",
    fontSize1: 12,
    fontSize2: 14,
    fontWeight1: 500,
    fontWeight2: 700,
    button: 10,
    element: 10,
    fontColor: "#000000",
    fontHighlight: "#ff4444",
    backgroundMain1: "#ffffff",
    backgroundMain2: "#ffffff",
    background1: "#ffffff",
    background2: "#ffffff",
    background3: "#ffffff",
    background4: "#ffffff",
    color1: "#ffffff",
    color2: "#ffffff",
    color3: "#ffffff",
    color4: "#ffffff",
    button1: "#ffffff",
    button2: "#ffffff",
    button3: "#ffffff",
    button4: "#ffffff",
  },
]
