export default function PageHero({ eyebrow, title, body, badge }) {
  return (
    <section className="bg-white border-b border-slate-200 py-12 sm:py-16 text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        {eyebrow && (
          <span className="inline-block text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full uppercase tracking-wider">
            {eyebrow}
          </span>
        )}
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight leading-tight">
          {title}
        </h1>
        {body && (
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            {body}
          </p>
        )}
        {badge && (
          <div className="pt-2">
            <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1 rounded-md border border-slate-200">
              {badge}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
