
type personProps= {
    name:{
        firstName: string,
        lastName: string
    }
        
    }
const Person = (prop: personProps) => {
    
  return (
    <div>
      <h1>my first name is {prop.name.firstName} and my last name is {prop.name.lastName}</h1>
    </div>
  )
}

export default Person
