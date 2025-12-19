export const typeDefs = `#graphql

input RegisterInput {
  email: String!
  password: String!
  name: String!
}

input LoginInput {
email: String,
password: String

}

type User {
  id: ID!
  email: String!
  name: String!
}

type AuthPayload {
  token: String!
  user: User!
}

type UserType {
  userType: String!
  value: String!
}

type Query {
  userTypes: [UserType!]!
}


type Mutation {
  register(input: RegisterInput!): User!
  login(input: LoginInput!): AuthPayload!
}

`;
