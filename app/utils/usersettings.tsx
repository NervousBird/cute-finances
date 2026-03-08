import type { User } from "~/types/user"
import { changeHexColor } from "./colorediting"


export let userSettings = {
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
      dark = changeHexColor(data, 10)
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
