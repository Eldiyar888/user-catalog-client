import { gql } from "@apollo/client";

export const GET_USERS = gql`
  query GetUsers(
    $offset: Int
    $limit: Int
    $name: String
    $email: String
    $country: [String!]
    $registeredFrom: String
    $registeredTo: String
  ) {
    users(
      offset: $offset
      limit: $limit
      name: $name
      email: $email
      country: $country
      registeredFrom: $registeredFrom
      registeredTo: $registeredTo
    ) {
      id
      name
      email
      country
      registeredAt
    }
  }
`;
