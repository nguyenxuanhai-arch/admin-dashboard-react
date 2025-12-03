export default function AdminFooter() {
    return (
        <footer className="h-10 border-t border-slate-200 bg-white flex items-center justify-center text-xs text-slate-500">
            © {new Date().getFullYear()} Admin Panel. All rights reserved.
        </footer>
    );
}
