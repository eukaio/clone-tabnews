import { useState } from "react";
import { useRouter } from "next/router";
import { Button, FormControl, TextInput, Stack, Heading } from "@primer/react";
import DefaultLayout from "interface/DefaultLayout";
import useUser from "interface/hooks/useUser";

export default function LoginPage() {
  return (
    <DefaultLayout
      contentWidth="small"
      metadata={{
        title: "Login",
        description: "Faça login na sua conta.",
      }}
    >
      <Stack gap="spacious">
        <Heading as="h1">Login</Heading>
        <LoginForm />
      </Stack>
    </DefaultLayout>
  );
}

function LoginForm() {
  const router = useRouter();
  const { fetchUser } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const requestBody = { email, password };

    const response = await fetch("/api/v1/sessions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    if (response.status !== 201) {
      return;
    }

    await fetchUser();
    router.push("/");
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="normal">
        <FormControl>
          <FormControl.Label>E-mail</FormControl.Label>
          <TextInput
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
            }}
            block
          />
        </FormControl>

        <FormControl>
          <FormControl.Label>Senha</FormControl.Label>
          <TextInput
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
            }}
            type="password"
            block
          />
        </FormControl>
        <Stack.Item>
          <Button variant="primary" block type="submit">
            Entrar
          </Button>
        </Stack.Item>
      </Stack>
    </form>
  );
}
