import DefaultLayout from "interface/DefaultLayout";

export default function Home() {
  return (
    <DefaultLayout
      metadata={{
        description: "Bem-vindo à página inicial do eukaio.",
      }}
    >
      <h1>🚧 Desenvolvedor full stack em construção.</h1>
      <p>
        <a href="https://github.com/eukaio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="alt_text"
            width="100px"
            src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white"
          />
        </a>
      </p>
      <p>
        <a href="https://www.linkedin.com/in/kaio-junio-goncalves/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="alt_text"
            width="100px"
            src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white"
          />
        </a>
      </p>
    </DefaultLayout>
  );
}
