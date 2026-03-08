import { useState, useEffect } from "react"
import { useOutletContext } from "react-router"
import { addUserSettings, updateUserSettings } from "firebase/firebaseCalls"
import { userSettings, updateSettings } from "~/utils/usersettings"
import { changeHexColor } from"~/utils/colorediting"
import type { User } from "~/types/user"
import "./styles.css"

export default function UserPage() {
  const { user } = useOutletContext()
  const [formData, setFormData] = useState<User>(userSettings)

  function updateStyles(key: string, data: string) {
    const light = changeHexColor(data, 10)
    const dark = changeHexColor(data, 10)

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
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target
    setFormData((prev) => ({...prev, [name]: value}))
    updateStyles(name, value)
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    console.log(formData)
    updateSettings(formData)
    if(userSettings.id === "") {
      console.log("add settings")
      addUserSettings(user.uid, userSettings)
    } else {
      console.log("update settings")
      updateUserSettings(user.uid, userSettings.id, formData)
    }
  }

  useEffect(() => {
    console.log("update")
    // auto load and update the formData with the correct info
    setFormData(userSettings)
    console.log(formData)
  }, [userSettings])

  return (
    <section>
      {/* {user && <h2>{user.displayName}</h2>} */}
      <h3 className="preset-title">Presets</h3>
      <section className="presets-container">
        <div className="preset">
          <h4>Preset 1</h4>
          <div className="preset-colors-container">
            {"map colors here"}
          </div>
          <button>Switch</button>
        </div>
        <div className="preset">
          <h4>Preset 2</h4>
          <div className="preset-colors-container">
            {"map colors here"}
          </div>
          <button>Switch</button>
        </div>
        <div className="preset">
          <h4>Preset 3</h4>
          <div className="preset-colors-container">
            {"map colors here"}
          </div>
          <button>Switch</button>
        </div>
        <div className="preset">
          <h4>Preset 4</h4>
          <div className="preset-colors-container">
            {"map colors here"}
          </div>
          <button>Switch</button>
        </div>
        <div className="preset">
          <h4>Preset 5</h4>
          <div className="preset-colors-container">
            {"map colors here"}
          </div>
          <button>Switch</button>
        </div>
        <div className="preset">
          <h4>Preset 6</h4>
          <div className="preset-colors-container">
            {"map colors here"}
          </div>
          <button>Switch</button>
        </div>
      </section>
      <section>
        <form className="user-settings-form" onSubmit={handleSubmit}>
          <div className="user-settings-container">
            <h3>Fonts</h3>
            <div className="input-container">
              <label htmlFor="user-font2">Title Font Style:</label>
              <select
                id="user-font2"
                name="fontType2"
                value={formData.fontType2}
                onChange={handleChange}
              >
                <option value="Montserrat">Montserrat</option>
                <option value="Sono">Sono</option>
                <option value="Chango">Chango</option>
                <option value="Sour Gummy">Sour Gummy</option>
                <option value="Fira Code">Fira Code</option>
                <option value="Delius">Delius</option>
                <option value="Yellowtail">Yellowtail</option>
              </select>
            </div>
            <div className="input-container">
              <label htmlFor="user-font1">Standard Font Style:</label>
              <select
                id="user-font1"
                name="fontType1"
                value={formData.fontType1}
                onChange={handleChange}
              >
                <option value="Montserrat">Montserrat</option>
                <option value="Sono">Sono</option>
                <option value="Chango">Chango</option>
                <option value="Sour Gummy">Sour Gummy</option>
                <option value="Fira Code">Fira Code</option>
                <option value="Delius">Delius</option>
                <option value="Yellowtail">Yellowtail</option>
              </select>
            </div>
            <div className="input-container">
              <label htmlFor="user-font-color">Color:</label>
              <input
                id="user-font-color"
                name="fontColor"
                value={formData.fontColor}
                type="color"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-font-highlight">Highlight:</label>
              <input
                id="user-font-highlight"
                name="fontHighlight"
                value={formData.fontHighlight}
                type="color"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-font-size2">Title Size:</label>
              <input
                id="user-font-size2"
                name="fontSize2"
                value={formData.fontSize2}
                type="number"
                min="8"
                max="20"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-font-size1">Font Size:</label>
              <input
                id="user-font-size1"
                name="fontSize1"
                value={formData.fontSize1}
                type="number"
                min="8"
                max="20"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-font-weight2">Title Weight:</label>
              <input
                id="user-font-weight2"
                name="fontWeight2"
                value={formData.fontWeight2}
                type="number"
                min="100"
                max="900"
                step="100"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-font-weight1">Font Weight:</label>
              <input
                id="user-font-weight1"
                name="fontWeight1"
                value={formData.fontWeight1}
                type="number"
                min="100"
                max="900"
                step="100"
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="user-settings-container">
            <h3>Elements</h3>
            <div className="input-container">
              <label htmlFor="user-border-button">Button Roundness:</label>
              <input
                id="user-border-button"
                name="button"
                value={formData.button}
                type="number"
                min="0"
                max="100"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-border-element">Element Roundness:</label>
              <input
                id="user-border-element"
                name="element"
                value={formData.element}
                type="number"
                min="0"
                max="100"
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="user-settings-container colors">
            <h3>Colors</h3>
            <h4>Background</h4>
            <div className="input-container">
              <label htmlFor="user-color-background2">Color 1:</label>
              <input
                id="user-color-background2"
                name="backgroundMain1"
                value={formData.backgroundMain1}
                type="color"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-color-background1">Color 2:</label>
              <input
                id="user-color-background1"
                name="backgroundMain2"
                value={formData.backgroundMain2}
                type="color"
                onChange={handleChange}
              />
            </div>
            <h4>Backgrounds</h4>
            <div className="input-container">
              <label htmlFor="user-color-background1">Color 1:</label>
              <input
                id="user-color-background1"
                name="background1"
                value={formData.background1}
                type="color"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-color-background2">Color 2:</label>
              <input
                id="user-color-background2"
                name="background2"
                value={formData.background2}
                type="color"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-color-background3">Color 3:</label>
              <input
                id="user-color-background3"
                name="background3"
                value={formData.background3}
                type="color"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-color-background4">Color 4:</label>
              <input
                id="user-color-background4"
                name="background4"
                value={formData.background4}
                type="color"
                onChange={handleChange}
              />
            </div>
            <h4>Colors</h4>
            <div className="input-container">
              <label htmlFor="user-color-color1">Color 1:</label>
              <input
                id="user-color-color1"
                name="color1"
                value={formData.color1}
                type="color"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-color-color2">Color 2:</label>
              <input
                id="user-color-color2"
                name="color2"
                value={formData.color2}
                type="color"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-color-color3">Color 3:</label>
              <input
                id="user-color-color3"
                name="color3"
                value={formData.color3}
                type="color"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-color-color4">Color 4:</label>
              <input
                id="user-color-color4"
                name="color4"
                value={formData.color4}
                type="color"
                onChange={handleChange}
              />
            </div>
            <h4>Buttons</h4>
            <div className="input-container">
              <label htmlFor="user-color-button1">Color 1:</label>
              <input
                id="user-color-button1"
                name="button1"
                value={formData.button1}
                type="color"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-color-button2">Color 2:</label>
              <input
                id="user-color-button2"
                name="button2"
                value={formData.button2}
                type="color"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-color-button3">Color 3:</label>
              <input
                id="user-color-button3"
                name="button3"
                value={formData.button3}
                type="color"
                onChange={handleChange}
              />
            </div>
            <div className="input-container">
              <label htmlFor="user-color-button4">Color 4:</label>
              <input
                id="user-color-button4"
                name="button4"
                value={formData.button4}
                type="color"
                onChange={handleChange}
              />
            </div>
          </div>
          <button type="submit">Save</button>
        </form>
      </section>
    </section>
  )
}
