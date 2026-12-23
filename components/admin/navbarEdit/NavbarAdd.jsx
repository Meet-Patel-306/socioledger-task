"use client";

export default function NavbarAdd({ setNavbarRef }) {
  async function handleSubmit(e) {
    // Prevent the browser from reloading the page
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const name = formData.get("name");
    const url = formData.get("url");
    console.log(name, url, "That data add");
    try {
      const res = await fetch("/api/navbar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: name, url: url }),
      });
      if (res.ok) {
        setNavbarRef((prev) => prev + 1);
      }
      console.log(res);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <>
      <form className="max-w-sm mx-auto" onSubmit={handleSubmit}>
        <div className="mb-5">
          <label
            htmlFor="name"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Your Tab Name
          </label>
          <input
            type="string"
            id="name"
            name="name"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder="Home"
            required
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="url"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Your Tab URL
          </label>
          <input
            type="string"
            id="url"
            name="url"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder="home"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-[#9C5F08] text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          Submit
        </button>
      </form>
    </>
  );
}
