import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function CategoryPage() {
  const { categoryId } = useParams();

  return (
    <div className="pt-28 pb-16 px-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <Link to="/courses" className="text-sm text-red-600 font-bold hover:underline">
          &larr; Back to All Courses
        </Link>
      </div>

      <h1 className="text-3xl font-black text-slate-900 capitalize mb-4">
        {categoryId?.replace('-', ' ')} Sub-Courses
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <Link
          to={`/courses/${categoryId}/frontend-basics`}
          className="p-6 bg-slate-50 border border-slate-200 rounded-xl hover:border-red-500 transition-all"
        >
          <h2 className="text-xl font-bold text-slate-800">Frontend Foundations</h2>
          <p className="text-slate-600 text-sm mt-1">HTML5, CSS3, JavaScript ES6+</p>
        </Link>

        <Link
          to={`/courses/${categoryId}/fullstack-react`}
          className="p-6 bg-slate-50 border border-slate-200 rounded-xl hover:border-red-500 transition-all"
        >
          <h2 className="text-xl font-bold text-slate-800">Fullstack React & Node</h2>
          <p className="text-slate-600 text-sm mt-1">React, Express, MongoDB, REST APIs</p>
        </Link>
      </div>
    </div>
  );
}