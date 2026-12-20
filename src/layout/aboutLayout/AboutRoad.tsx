import Button from "../../components/Button"

const AboutRoad = () => {
  return (
    <article className=" px-3 grid place-content-center w-full">
      <section className="">
        <h2 className=" font-bold text-4xl mt-5 mb-7">
         This is the first section
        </h2>
        <p>
            Roadmap Genius helps people make better career decisions early. Too many people find out about important options too late, not because they lack ability, but because they lacked clear guidance.
        </p>
        <div className="flex gap-3 whitespace-nowrap flex-wrap">
            <Button 
                title="Clarity over complexity"
                className="bg-blue-200 text-blue-900"
            />
            <Button 
                title="Structure over scattered information"
                className="bg-blue-200 text-blue-900"
            />
            <Button 
                title="Action over endless research"
                className="bg-blue-200 text-blue-900"
            />
        </div>
      </section>
    </article>
  )
}

export default AboutRoad
