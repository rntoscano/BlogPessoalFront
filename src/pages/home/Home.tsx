function Home() {
  return (
    <>
      <div
        style={{
          backgroundColor: "#312e81",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1200px",
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            alignItems: "center",
            color: "white",
            padding: "3rem 2rem",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <h2
              style={{
                fontSize: "3rem",
                fontWeight: "bold",
                textAlign: "center",
              }}
            >
              Seja Bem Vinde!
            </h2>

            <p
              style={{
                fontSize: "1.25rem",
                textAlign: "center",
              }}
            >
              Expresse aqui seus pensamentos e opiniões
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
              }}
            >
              <button
                style={{
                  backgroundColor: "#ffffff",
                  color: "#312e81",
                  border: "none",
                  borderRadius: "0.5rem",
                  padding: "0.75rem 1.5rem",
                  fontSize: "1rem",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Nova Postagem
              </button>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <img
              src="https://i.imgur.com/fyfri1v.png"
              alt="Imagem Página Home"
              style={{
                width: "100%",
                maxWidth: "450px",
              }}
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default Home