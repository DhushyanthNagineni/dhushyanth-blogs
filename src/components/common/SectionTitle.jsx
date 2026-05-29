const SectionTitle = ({
  badge,
  title,
  description,
}) => {
  return (
    <div className="mb-14">

      {badge && (
        <div className="inline-flex px-4 py-2 rounded-full border border-green-500/20 bg-green-500/10 text-green-300 text-sm mb-5">
          {badge}
        </div>
      )}

      <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-zinc-400 max-w-2xl text-lg leading-relaxed">
          {description}
        </p>
      )}

    </div>
  );
};

export default SectionTitle;