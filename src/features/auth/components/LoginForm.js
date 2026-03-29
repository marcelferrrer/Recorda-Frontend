import * as Form from "@radix-ui/react-form";
import { useState } from "react";
import { Button,Flex,Text } from "@radix-ui/themes";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
<p>Login</p>
    </>
  );
}

export default LoginForm;