export default function Experience() {
    return (
        <section id="experience" className="py-20 px-6">
            <h2 className="text-4xl font-bold text-center mb-12 text-white">
                Experience
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
                {[
                    { label: "Experience", value: "4+ Years" },
                    { label: "Applications", value: "4+" },
                    { label: "Teams", value: "2+" },
                    { label: "Users Impacted", value: "100k+" },
                ].map((item) => (
                    <div
                        key={item.label}
                        className="bg-gray-900 border border-gray-800 rounded-xl p-5 text-center"
                    >
                        <div className="text-2xl font-bold text-indigo-400">
                            {item.value}
                        </div>
                        <div className="text-sm text-gray-400">
                            {item.label}
                        </div>
                    </div>
                ))}
            </div>

            <div className="max-w-4xl mx-auto bg-gray-900/60 border border-gray-800 rounded-2xl p-8 transition hover:-translate-y-1 hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.4)]">

                <h3 className="text-2xl font-semibold text-indigo-400">
                    Frontend Developer – TCS
                </h3>
                <p className="text-gray-400 mb-6">2021 – 2025</p>

                <ul className="space-y-3 text-gray-300 list-disc pl-6">
                    <li>
                        Designed and developed enterprise-scale applications using
                        <span className="text-indigo-400"> React, Next.js, and TypeScript</span>.
                    </li>
                    <li>
                        Improved application performance by
                        <span className="text-indigo-400"> 30%</span> through code splitting,
                        memoization, and optimized API calls.
                    </li>
                    <li>
                        Reduced production bug rate by
                        <span className="text-indigo-400"> 20%</span> by implementing unit tests
                        and improving code quality standards.
                    </li>
                    <li>
                        Worked on
                        <span className="text-indigo-400"> microfrontend architecture</span>,
                        enabling independent deployments for multiple teams.
                    </li>
                    <li>
                        Implemented and maintained
                        <span className="text-indigo-400"> CI/CD pipelines</span> using GitHub
                        Actions and Jenkins for smooth releases.
                    </li>
                </ul>

            </div>
        </section>
    );
}
