"use client";

import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
} from "@apollo/client";

import { ApolloProvider } from "@apollo/client/react";

const client = new ApolloClient({
  link: new HttpLink({ uri: "http://localhost:3000/api/graphql" }),
  cache: new InMemoryCache(),
});

export default function Provider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ApolloProvider client={client}>
      {children}
    </ApolloProvider>
  );
}