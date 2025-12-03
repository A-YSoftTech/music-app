
import React, { useState } from 'react';
import { ARTIST_REPORTS, ALBUM_REPORTS } from '../constants';
import { Search, Filter, Download } from 'lucide-react';

interface TableProps {
  type: 'artist' | 'album';
}

const Reports: React.FC<TableProps> = ({ type }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [entries, setEntries] = useState(13);
  
  const isArtist = type === 'artist';
  const data: any[] = isArtist ? ARTIST_REPORTS : ALBUM_REPORTS;

  const filteredData = data.filter(item => 
    Object.values(item).some(val => 
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const handleExport = () => {
    try {
        // Define headers based on report type
        const headers = isArtist 
        ? ['ID', 'Artist Name', 'Revenue', 'Net Total']
        : ['ID', 'Release Title', 'Artist', 'Project Code', 'Revenue', 'Total'];
        
        const csvRows = [];
        csvRows.push(headers.join(','));

        // Map data to CSV rows
        filteredData.forEach(row => {
        const values = isArtist 
            ? [
                row.id,
                `"${String(row.artist || '').replace(/"/g, '""')}"`, // Escape double quotes
                row.revenue.toFixed(3),
                row.total.toFixed(3)
            ]
            : [
                row.id,
                `"${String(row.release || '').replace(/"/g, '""')}"`,
                `"${String(row.artist || '').replace(/"/g, '""')}"`,
                `"${String(row.projectCode || '').replace(/"/g, '""')}"`,
                row.revenue.toFixed(3),
                row.total.toFixed(3)
            ];
        csvRows.push(values.join(','));
        });

        const csvString = csvRows.join('\n');
        // Add BOM for Excel compatibility
        const blob = new Blob(["\uFEFF" + csvString], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `${type}-report-${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    } catch (error) {
        console.error("Export failed:", error);
        alert("Failed to export data. See console for details.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 relative">
       {/* Header with Neon Accent */}
       <div className="relative glass-panel rounded-2xl shadow-lg mb-8 p-8 overflow-hidden animate-fade-in-up border-l-4 border-cyan-500">
           <div className="absolute top-0 right-0 w-96 h-96 opacity-10 bg-gradient-to-l from-cyan-500 to-transparent blur-3xl pointer-events-none"></div>
           
           <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                     <h1 className="text-4xl font-bold text-white mb-2">{isArtist ? 'Artist Reports' : 'Album Reports'}</h1>
                     <p className="text-gray-400">Detailed financial breakdowns and royalty statements.</p>
                </div>
                <button 
                  type="button"
                  onClick={handleExport}
                  className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-lg border border-cyan-500/30 transition-all active:scale-95 cursor-pointer"
                >
                    <Download size={16} />
                    <span>Export CSV</span>
                </button>
           </div>
       </div>

       {/* Table Card */}
       <div className="glass-panel rounded-xl shadow-2xl overflow-hidden animate-fade-in-up delay-100 border border-white/5">
           
           {/* Controls */}
           <div className="p-6 border-b border-white/5 bg-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                 <span className="text-sm text-gray-400 font-medium">Show</span>
                 <select 
                    value={entries} 
                    onChange={(e) => setEntries(Number(e.target.value))}
                    className="border border-white/10 rounded-lg px-3 py-1.5 bg-[#1a1a1a] text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm shadow-sm transition-all"
                 >
                    <option value={10}>10</option>
                    <option value={13}>13</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                 </select>
                 <span className="text-sm text-gray-400">entries</span>
              </div>

              <div className="relative group w-full md:w-64">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-cyan-400 transition-colors" size={16} />
                 <input 
                    type="text" 
                    placeholder="Search database..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full border border-white/10 rounded-full pl-10 pr-4 py-2 bg-[#1a1a1a] text-gray-200 placeholder-gray-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 text-sm transition-all shadow-sm"
                 />
              </div>
           </div>

           {/* Data Table */}
           <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                 <thead>
                    <tr className="bg-white/5 text-gray-400 font-medium border-b border-white/5 text-xs uppercase tracking-wider">
                       {isArtist ? (
                           <>
                            <th className="p-4 pl-6">Artist Name</th>
                            <th className="p-4">Revenue (USD)</th>
                            <th className="p-4">Net Total</th>
                           </>
                       ) : (
                           <>
                            <th className="p-4 pl-6">Release Title</th>
                            <th className="p-4">Artist</th>
                            <th className="p-4">UPC / ISRC</th>
                            <th className="p-4">Revenue</th>
                            <th className="p-4">Total</th>
                           </>
                       )}
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-white/5">
                    {filteredData.slice(0, entries).map((row, index) => (
                        <tr 
                            key={row.id} 
                            className="group hover:bg-cyan-500/5 transition-colors duration-200"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            {isArtist ? (
                                <>
                                    <td className="p-4 pl-6 font-semibold text-gray-200 group-hover:text-cyan-400 transition-colors">{row.artist}</td>
                                    <td className="p-4 font-mono text-gray-400">${row.revenue.toFixed(3)}</td>
                                    <td className="p-4 font-mono font-bold text-green-400 drop-shadow-[0_0_5px_rgba(74,222,128,0.2)]">${row.total.toFixed(3)}</td>
                                </>
                            ) : (
                                 <>
                                    <td className="p-4 pl-6 font-semibold text-gray-200 group-hover:text-cyan-400 transition-colors">{row.release}</td>
                                    <td className="p-4 text-gray-400">{row.artist}</td>
                                    <td className="p-4 text-xs">
                                        <span className="px-2 py-1 bg-white/5 rounded text-gray-500 font-mono border border-white/5 group-hover:border-cyan-500/30 transition-colors">{row.projectCode}</span>
                                    </td>
                                    <td className="p-4 font-mono text-gray-400">${row.revenue.toFixed(3)}</td>
                                    <td className="p-4 font-mono font-bold text-green-400 drop-shadow-[0_0_5px_rgba(74,222,128,0.2)]">${row.total.toFixed(3)}</td>
                                </>
                            )}
                        </tr>
                    ))}
                    {filteredData.length === 0 && (
                        <tr>
                            <td colSpan={isArtist ? 3 : 5} className="p-12 text-center text-gray-500 flex flex-col items-center">
                                <Filter size={48} className="mb-4 opacity-20" />
                                <span>No matching records found in database.</span>
                            </td>
                        </tr>
                    )}
                 </tbody>
              </table>
           </div>
           
           <div className="p-4 border-t border-white/5 bg-white/5 text-xs text-gray-500 flex justify-between items-center">
                <span>Showing {Math.min(filteredData.length, entries)} of {filteredData.length} records</span>
                <div className="flex gap-2">
                    <button className="px-3 py-1 rounded bg-[#1a1a1a] border border-white/10 hover:bg-white/10 hover:text-white transition-colors disabled:opacity-50" disabled>Previous</button>
                    <button className="px-3 py-1 rounded bg-[#1a1a1a] border border-white/10 hover:bg-white/10 hover:text-white transition-colors">Next</button>
                </div>
           </div>
       </div>
    </div>
  );
};

export default Reports;
