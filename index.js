import { ApolloServer, gql } from 'apollo-server';
import { v1 as uuid } from 'uuid';
const persons = [
  {
    id: "1",
    name: "Omar",
    phone: "6673283223",
    email: "omar@gmail.com",
    street: "Coníferas 3712",
    state: "Sinaloa",
    city: "Culiacán",
    country: "México",
    zip: "80000"
  },
  {
    id: "2",
    name: "Ana",
    phone: "6673283224",
    email: "ana@gmail.com",
    street: "Robles 1234",
    municipality: "Salamanca",
    state: "Castilla y León",
    city: "Salamanca",
    country: "España",
    zip: "37001"
  },
  {
    id: "3",
    name: "Luis",
    phone: "6673283225",
    email: "luis@gmail.com",
    street: "Pinos 5678",
    municipality: "Los Angeles",
    state: "California",
    city: "Los Angeles",
    country: "USA",
    zip: "90001"
  },
  {
    id: "4",
    name: "María",
    phone: "6673283226",
    email: "maria@gmail.com",
    street: "Jacarandas 890",
    municipality: "Mazatlán",
    state: "Sinaloa",
    city: "Mazatlán",
    country: "México",
    zip: "82000"
  },
  {
    id: "5",
    name: "Carlos",
    phone: "6673283227",
    email: "carlos@gmail.com",
    street: "Av. Insurgentes 1500",
    municipality: "Benito Juárez",
    state: "CDMX",
    city: "Ciudad de México",
    country: "México",
    zip: "03100"
  },
  {
    id: "6",
    name: "Sofía",
    phone: "6673283228",
    email: "sofia@gmail.com",
    street: "Calle Mayor 45",
    municipality: "Centro",
    state: "Comunidad de Madrid",
    city: "Madrid",
    country: "España",
    zip: "28013"
  },
  {
    id: "7",
    name: "Jorge",
    phone: "6673283229",
    email: "jorge@gmail.com",
    street: "Av. Vallarta 3200",
    municipality: "Zapopan",
    state: "Jalisco",
    city: "Guadalajara",
    country: "México",
    zip: "45110"
  },
  {
    id: "8",
    name: "Valentina",
    phone: "6673283230",
    email: "valentina@gmail.com",
    street: "Gran Vía 120",
    municipality: "Eixample",
    state: "Cataluña",
    city: "Barcelona",
    country: "España",
    zip: "08008"
  },
  {
    id: "9",
    name: "Daniel",
    phone: "6673283231",
    email: "daniel@gmail.com",
    street: "5th Avenue 10",
    municipality: "Manhattan",
    state: "New York",
    city: "New York",
    country: "USA",
    zip: "10011"
  },
  {
    id: "10",
    name: "Fernanda",
    phone: "6673283232",
    email: "fernanda@gmail.com",
    street: "Av. Patria 200",
    municipality: "Tlaquepaque",
    state: "Jalisco",
    city: "Guadalajara",
    country: "México",
    zip: "45500"
  },
  {
    id: "11",
    name: "Diego",
    phone: "6673283233",
    email: "diego@gmail.com",
    street: "Av. Universidad 800",
    municipality: "San Nicolás de los Garza",
    state: "Nuevo León",
    city: "Monterrey",
    country: "México",
    zip: "66450"
  },
  {
    id: "12",
    name: "Paula",
    phone: "6673283234",
    email: "paula@gmail.com",
    street: "Calle Alcalá 200",
    municipality: "Salamanca",
    state: "Comunidad de Madrid",
    city: "Madrid",
    country: "España",
    zip: "28028"
  },
  {
    id: "13",
    name: "Ricardo",
    phone: "6673283235",
    email: "ricardo@gmail.com",
    street: "Ocean Drive 55",
    municipality: "Miami Beach",
    state: "Florida",
    city: "Miami",
    country: "USA",
    zip: "33139"
  },
  {
    id: "14",
    name: "Lucía",
    phone: "6673283236",
    email: "lucia@gmail.com",
    street: "Av. Reforma 250",
    municipality: "Cuauhtémoc",
    state: "CDMX",
    city: "Ciudad de México",
    country: "México",
    zip: "06600"
  },
  {
    id: "15",
    name: "Andrés",
    phone: "6673283237",
    email: "andres@gmail.com",
    street: "Blvd. Morelos 1200",
    municipality: "Hermosillo",
    state: "Sonora",
    city: "Hermosillo",
    country: "México",
    zip: "83260"
  },
  {
    id: "16",
    name: "Camila",
    phone: "6673283238",
    email: "camila@gmail.com",
    street: "Diagonal 80",
    municipality: "Chapinero",
    state: "Bogotá D.C.",
    city: "Bogotá",
    country: "Colombia",
    zip: "110111"
  },
  {
    id: "17",
    name: "Miguel",
    phone: "6673283239",
    email: "miguel@gmail.com",
    street: "Av. Las Américas 300",
    municipality: "Puebla",
    state: "Puebla",
    city: "Puebla",
    country: "México",
    zip: "72000"
  },
  {
    id: "18",
    name: "Elena",
    phone: "6673283240",
    email: "elena@gmail.com",
    street: "Paseo de Gracia 15",
    municipality: "Eixample",
    state: "Cataluña",
    city: "Barcelona",
    country: "España",
    zip: "08007"
  },
  {
    id: "19",
    name: "Hugo",
    phone: "6673283241",
    email: "hugo@gmail.com",
    street: "Market Street 400",
    municipality: "SoMa",
    state: "California",
    city: "San Francisco",
    country: "USA",
    zip: "94103"
  },
  {
    id: "20",
    name: "Gabriela",
    phone: "6673283242",
    email: "gabriela@gmail.com",
    street: "Av. Colón 100",
    municipality: "Centro",
    state: "Quintana Roo",
    city: "Cancún",
    country: "México",
    zip: "77500"
  },
  {
    id: "21",
    name: "Sergio",
    phone: "6673283243",
    email: "sergio@gmail.com",
    street: "Av. Tecnológico 900",
    municipality: "Aguascalientes",
    state: "Aguascalientes",
    city: "Aguascalientes",
    country: "México",
    zip: "20000"
  },
  {
    id: "22",
    name: "Patricia",
    phone: "6673283244",
    email: "patricia@gmail.com",
    street: "Carrer de Sants 50",
    municipality: "Sants-Montjuïc",
    state: "Cataluña",
    city: "Barcelona",
    country: "España",
    zip: "08014"
  },
  {
    id: "23",
    name: "Raúl",
    phone: "6673283245",
    email: "raul@gmail.com",
    street: "Av. Juárez 700",
    municipality: "Toluca",
    state: "Estado de México",
    city: "Toluca",
    country: "México",
    zip: "50000"
  },
  {
    id: "24",
    name: "Isabella",
    phone: "6673283246",
    email: "isabella@gmail.com",
    street: "Rua Augusta 100",
    municipality: "Consolação",
    state: "São Paulo",
    city: "São Paulo",
    country: "Brasil",
    zip: "01305-000"
  },
  {
    id: "25",
    name: "Tomás",
    phone: "6673283247",
    email: "tomas@gmail.com",
    street: "Av. Central 350",
    municipality: "Guadalupe",
    state: "Nuevo León",
    city: "Monterrey",
    country: "México",
    zip: "67100"
  },
  {
    id: "26",
    name: "Natalia",
    phone: "6673283248",
    email: "natalia@gmail.com",
    street: "Calle 10 #20-30",
    municipality: "El Poblado",
    state: "Antioquia",
    city: "Medellín",
    country: "Colombia",
    zip: "050021"
  },
  {
    id: "27",
    name: "Bruno",
    phone: "6673283249",
    email: "bruno@gmail.com",
    street: "Av. del Mar 120",
    municipality: "Puerto Vallarta",
    state: "Jalisco",
    city: "Puerto Vallarta",
    country: "México",
    zip: "48300"
  },
  {
    id: "28",
    name: "Renata",
    phone: "6673283250",
    email: "renata@gmail.com",
    street: "Av. Libertador 500",
    municipality: "Recoleta",
    state: "Santiago Metropolitan",
    city: "Santiago",
    country: "Chile",
    zip: "8320000"
  },
  {
    id: "29",
    name: "Alberto",
    phone: "6673283251",
    email: "alberto@gmail.com",
    street: "Av. Constitución 55",
    municipality: "San Pedro Garza García",
    state: "Nuevo León",
    city: "Monterrey",
    country: "México",
    zip: "66220"
  },
  {
    id: "30",
    name: "Carolina",
    phone: "6673283252",
    email: "carolina@gmail.com",
    street: "Calle Urquiza 900",
    municipality: "Rosario",
    state: "Santa Fe",
    city: "Rosario",
    country: "Argentina",
    zip: "2000"
  }
];

const typeDefs = gql `
  enum SiONo{
    SI
    NO  
  }

type Person {
    name: String!
    phone: String
    street: String!
    email: String!
    city: String!
    state: String!
    Direccion: String!
    country: String!
    municipality: String
    zip: Int!
    id: ID!
}

type Query {
    allPersons(phone: SiONo): [Person]!
    FiltroMexa(country: String!): [Person!]!
    peersonCount: Int!
    findPerson(name: String!): Person
    findStreet(street: String!): [Person!]!
    findEmail(email: String!): Person
    
    }
type Mutation{
  addPerson(
        name: String!
        phone: String
        street: String!
        city: String!
    ): Person
  editPerson(
    name: String!
    phone: String!
    ): Person
}
`
const resolvers = {
    Query: {
        allPersons: (root , args) => {
            if(!args.phone) return persons
          const byPhone = person =>
            args.phone === "SI" ? person.phone : !person.phone
          return persons.filter(byPhone);
        },
        peersonCount: () => persons.length,
        findPerson: (root, args) => {
            const {name} = args 
            return persons.find(person => person.name === name)
        },
        findStreet: (root, args) =>{
            const {street} = args
            return persons.filter(person => person.street === street)
        },
     FiltroMexa: (root, { country }) => {
  return persons.filter(person => person.country === country);
}
,
        findEmail: (root, args) =>{
            const {email}= args
            return persons.find(persons => persons.email === email)
        }

    },
    Mutation:{
         addPerson: (root, args) =>{
          const person = {...args, id: uuid()}
          persons.push(person)
          return person
         },
         editPerson: (root , args) => {
          const personIndex = persons.findIndex(p => p.name === args.name)

          if(personIndex === -1) return null
          const person = persons[personIndex]
          const updatePerson = {...person, phone: args.phone}
          persons[personIndex] = updatePerson
          return updatePerson
         }
    },
    Person: {
        Direccion: (root) => `${root.street} , ${root.city} ${root.state}`,
     
    }
}

const server = new ApolloServer({
    typeDefs,
    resolvers,
});

server.listen().then(({url}) =>{
    console.log(`Servidor ejecutando desde ${url}`)
})