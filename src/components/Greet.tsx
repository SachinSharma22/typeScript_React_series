type greetProp = {
    name : string
}
const Greet = (prop:greetProp) => {
  return (
    <div>
      <h1>Welcome: {prop.name}</h1>
    </div>
  )
}

export default Greet
