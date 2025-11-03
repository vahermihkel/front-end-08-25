
function SortButtons(props) {

  function sorteeriAZ() {
    props.autod.sort((a,b) => a.nimi.localeCompare(b.nimi));
    props.setAutod(props.autod.slice());
  }

  function sorteeriZA() {
    props.autod.sort((a,b) => b.nimi.localeCompare(a.nimi));
    props.setAutod(props.autod.slice());
  }

  function sorteeriTahedKasv() {
    props.autod.sort((a,b) => a.nimi.length - b.nimi.length);
    props.setAutod(props.autod.slice());
  }

  function sorteeriTahedKah() {
    props.autod.sort((a,b) => b.nimi.length - a.nimi.length);
    props.setAutod(props.autod.slice());
  }

  function sorteeriHindKasv() {
    props.autod.sort((a,b) => a.hind - b.hind);
    props.setAutod(props.autod.slice());
  }

  function sorteeriHindKah() {
    props.autod.sort((a,b) => b.hind - a.hind);
    props.setAutod(props.autod.slice());
  }

  function sorteeriKolmasTahtAZ() {
    props.autod.sort((a,b) => a.nimi[2].localeCompare(b.nimi[2]));
    props.setAutod(props.autod.slice());
  }

  return (
    <div>
      <button onClick={sorteeriAZ}>Sorteeri AZ</button>
      <button onClick={sorteeriZA}>Sorteeri ZA</button>
      <button onClick={sorteeriTahedKasv}>Sorteeri tähed kasvavalt</button>
      <button onClick={sorteeriTahedKah}>Sorteeri tähed kahanevalt</button>
      <button onClick={sorteeriKolmasTahtAZ}>Sorteeri kolmas täht AZ</button>
      <button onClick={sorteeriHindKasv}>Sorteeri hind kasv</button>
      <button onClick={sorteeriHindKah}>Sorteeri hind kasv</button>
    </div>
  )
}

export default SortButtons