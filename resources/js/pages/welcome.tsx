import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="ProjectFlow - Professional Project Management">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-indigo-50 text-gray-900 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 dark:text-gray-100">
                {/* Header */}
                <header className="w-full border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-900/80">
                    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                        <nav className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
                                    📊
                                </div>
                                <h1 className="text-xl font-bold text-gray-900 dark:text-white">ProjectFlow</h1>
                            </div>
                            <div className="flex items-center space-x-4">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('login')}
                                            className="text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
                                        >
                                            Sign In
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                        >
                                            Get Started
                                        </Link>
                                    </>
                                )}
                            </div>
                        </nav>
                    </div>
                </header>

                {/* Hero Section */}
                <main className="flex-1">
                    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                        <div className="text-center">
                            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl dark:text-white">
                                Professional Project Management
                                <span className="block text-blue-600 dark:text-blue-400">Made Simple</span>
                            </h1>
                            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-300">
                                Streamline your client projects with role-based dashboards, time tracking, and seamless communication. 
                                Built for teams that deliver exceptional results.
                            </p>
                            <div className="mt-10 flex items-center justify-center gap-x-6">
                                {!auth.user && (
                                    <>
                                        <Link
                                            href={route('register')}
                                            className="rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                                        >
                                            Start Free Trial
                                        </Link>
                                        <Link
                                            href={route('login')}
                                            className="text-base font-semibold leading-6 text-gray-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                                        >
                                            View Demo <span aria-hidden="true">→</span>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Feature Grid */}
                        <div className="mx-auto mt-16 max-w-5xl">
                            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                                {/* Client Features */}
                                <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-gray-200 dark:bg-gray-800 dark:ring-gray-700">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/50">
                                            👤
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Client Portal</h3>
                                    </div>
                                    <ul className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Track project progress in real-time
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Monitor allocated vs spent hours
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Submit project requests & tickets
                                        </li>
                                    </ul>
                                </div>

                                {/* Account Manager Features */}
                                <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-gray-200 dark:bg-gray-800 dark:ring-gray-700">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/50">
                                            🤝
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Account Management</h3>
                                    </div>
                                    <ul className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Client relationship management
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Integrated ticketing system
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Project coordination & communication
                                        </li>
                                    </ul>
                                </div>

                                {/* Project Manager Features */}
                                <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-gray-200 dark:bg-gray-800 dark:ring-gray-700">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/50">
                                            🎯
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Project Management</h3>
                                    </div>
                                    <ul className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Break down projects into tasks
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Assign tasks to team members
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Track progress & deadlines
                                        </li>
                                    </ul>
                                </div>

                                {/* Finance Manager Features */}
                                <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-gray-200 dark:bg-gray-800 dark:ring-gray-700">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100 dark:bg-yellow-900/50">
                                            💰
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Financial Oversight</h3>
                                    </div>
                                    <ul className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Project budget tracking
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Cost analysis & reporting
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Resource allocation insights
                                        </li>
                                    </ul>
                                </div>

                                {/* Talent Features */}
                                <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-gray-200 dark:bg-gray-800 dark:ring-gray-700">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-900/50">
                                            ⚡
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Talent Dashboard</h3>
                                    </div>
                                    <ul className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            View assigned tasks & deadlines
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Log work hours & progress
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Communication with project managers
                                        </li>
                                    </ul>
                                </div>

                                {/* Communication Features */}
                                <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-gray-200 dark:bg-gray-800 dark:ring-gray-700">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/50">
                                            💬
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Smart Communication</h3>
                                    </div>
                                    <ul className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Role-based messaging system
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Project & task discussions
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2 text-green-500">✓</span>
                                            Automated notifications
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Demo Accounts */}
                        <div className="mx-auto mt-16 max-w-4xl">
                            <div className="rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 p-8 dark:from-gray-800 dark:to-gray-700">
                                <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-6">
                                    🚀 Try Our Demo Accounts
                                </h2>
                                <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
                                    Experience different user roles with pre-loaded data. All demo accounts use password: <code className="bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded">password</code>
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                                        <div className="font-semibold text-blue-600 dark:text-blue-400">👤 Client</div>
                                        <div className="text-gray-600 dark:text-gray-300">client@demo.com</div>
                                        <div className="text-xs text-gray-500 mt-1">Track projects & submit tickets</div>
                                    </div>
                                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                                        <div className="font-semibold text-green-600 dark:text-green-400">🤝 Account Manager</div>
                                        <div className="text-gray-600 dark:text-gray-300">account@demo.com</div>
                                        <div className="text-xs text-gray-500 mt-1">Manage client relationships</div>
                                    </div>
                                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                                        <div className="font-semibold text-purple-600 dark:text-purple-400">🎯 Project Manager</div>
                                        <div className="text-gray-600 dark:text-gray-300">project@demo.com</div>
                                        <div className="text-xs text-gray-500 mt-1">Organize tasks & teams</div>
                                    </div>
                                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                                        <div className="font-semibold text-yellow-600 dark:text-yellow-400">💰 Finance Manager</div>
                                        <div className="text-gray-600 dark:text-gray-300">finance@demo.com</div>
                                        <div className="text-xs text-gray-500 mt-1">Monitor budgets & costs</div>
                                    </div>
                                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                                        <div className="font-semibold text-indigo-600 dark:text-indigo-400">⚡ Talent</div>
                                        <div className="text-gray-600 dark:text-gray-300">talent@demo.com</div>
                                        <div className="text-xs text-gray-500 mt-1">Complete tasks & log time</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Footer */}
                <footer className="border-t border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-900/80">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        <div className="flex flex-col items-center justify-between space-y-4 sm:flex-row sm:space-y-0">
                            <div className="flex items-center space-x-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-sm">
                                    📊
                                </div>
                                <span className="font-semibold text-gray-900 dark:text-white">ProjectFlow</span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                Built with ❤️ for professional project management
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}