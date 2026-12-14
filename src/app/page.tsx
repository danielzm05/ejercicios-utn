export default function Page() {
  return (
    <main className="h-full flex justify-center items-center">
      <section className="flex flex-col justify-between items-center h-screen w-full bg-no-repeat bg-size-[90%] sm:bg-size-[60%] bg-position-[45%_60%] pt-30 pb-20" style={{backgroundImage: `url('/background.png')` }}>
        <a href="mailto:someone@example.com" className="text-3xl  font-font1 uppercase"> Aportar</a>
      </section>
    </main>
  );
}
