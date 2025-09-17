
function MaksimaalneKalkulaator() {
  // https://www.lhv.ee/et/kodulaen ---> Maksimaalne limiit

  return (
    <div>
      <label>Ülalpeetavate arv</label>
      <select>
        <option>0</option>
        <option>1</option>
        <option>2</option>
        <option>3</option>
        <option>4</option>
        <option value="5">5+</option>
      </select> <br />
      <label>Netosissetulek</label>
      <input type="text" /> <br />
      <label>Igakuised kohustused</label>
      <input type="text" /> <br />
      <div>Maksimaalne määr: {} €</div>
    </div>
  )
}

export default MaksimaalneKalkulaator