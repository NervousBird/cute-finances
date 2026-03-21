import { userSettings, updateSettings, settingsPresets } from "~/utils/usersettings"

type Props = {
  index: string
  settingsPreset: {
    id: string
    displayName: string
    fontType1: string
    fontType2: string
    fontSize1: number
    fontSize2: number
    fontWeight1: number
    fontWeight2: number
    button: number
    element: number
    fontColor: string
    fontHighlight: string
    backgroundMain1: string
    backgroundMain2: string
    background1: string
    background2: string
    background3: string
    background4: string
    color1: string
    color2: string
    color3: string
    color4: string
    button1: string
    button2: string
    button3: string
    button4: string
  }
  handlePresetClick: (event: React.MouseEvent<HTMLButtonElement>) => void
}

export default function Preset({ index, settingsPreset, handlePresetClick }: Props) {

  return (
    <section>
      <div className="preset">
        <h4>{settingsPreset.displayName}</h4>
        <h5 style={{fontFamily: settingsPreset.fontType2}}>Title</h5>
        <p style={{fontFamily: settingsPreset.fontType1}}>Text</p>
        <div className="preset-colors-container">
          <div style={{background: settingsPreset.backgroundMain1}}></div>
          <div style={{background: settingsPreset.backgroundMain2}}></div>
          <div style={{background: settingsPreset.background1}}></div>
          <div style={{background: settingsPreset.background2}}></div>
          <div style={{background: settingsPreset.background3}}></div>
          <div style={{background: settingsPreset.background4}}></div>
          <div style={{background: settingsPreset.color1}}></div>
          <div style={{background: settingsPreset.color2}}></div>
          <div style={{background: settingsPreset.color3}}></div>
          <div style={{background: settingsPreset.color4}}></div>
          <div style={{background: settingsPreset.button1}}></div>
          <div style={{background: settingsPreset.button2}}></div>
          <div style={{background: settingsPreset.button3}}></div>
          <div style={{background: settingsPreset.button4}}></div>
          <div style={{background: settingsPreset.fontColor}}></div>
          <div style={{background: settingsPreset.fontHighlight}}></div>
        </div>
        <button name={index} onClick={handlePresetClick}>Switch</button>
      </div>
    </section>
  )
}
