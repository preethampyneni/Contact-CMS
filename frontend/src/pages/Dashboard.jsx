import React from 'react';
import Insights from '../components/Insights';
import SearchFilters from '../components/SearchFilters';
import ContactTable from '../components/ContactTable';
import EmptyState from '../components/EmptyState';
import LoadingState from '../components/LoadingState';
import ErrorMessage from '../components/ErrorMessage';

const Dashboard = ({
  contacts,
  resultIds,
  isLoading,
  error,
  searchQuery,
  setSearchQuery,
  searchMode,
  categoryFilter,
  setCategoryFilter,
  onEdit,
  onDelete,
  onViewDetails,
  onOpenAddModal,
  onRetry
}) => {

  // Calculate statistics from contacts array
  const stats = {
    total: contacts.length,
    personal: contacts.filter(c => c.category?.toLowerCase() === 'personal').length,
    friends: contacts.filter(c => c.category?.toLowerCase() === 'friends').length,
    family: contacts.filter(c => c.category?.toLowerCase() === 'family').length,
    work: contacts.filter(c => c.category?.toLowerCase() === 'work').length,
    college: contacts.filter(c => c.category?.toLowerCase() === 'college').length,
  };

  // Filter contacts by category dropdown AND real-time search query
  const ordered = resultIds ? resultIds.map(id => contacts.find(c => c.id === id)).filter(Boolean) : contacts;
  const displayedContacts = ordered.filter(c => {
    const matchesCategory = categoryFilter === 'All' || c.category?.toLowerCase() === categoryFilter.toLowerCase();
    const q = (searchQuery || '').trim().toLowerCase();
    if (!q) return matchesCategory;

    const nameMatch = (c.name || '').toLowerCase().includes(q);
    const phoneMatch = (c.phone || '').includes(q);
    const matchesSearch = searchMode === 'name' ? nameMatch : phoneMatch;

    return matchesCategory && (matchesSearch || nameMatch || phoneMatch);
  });

  return (
    <div className="animate-fade-in">
      
      <div className="page-head">
        <div><h1>Dashboard</h1><p>Your contact management overview</p></div>
        <button onClick={onOpenAddModal} className="btn btn-primary">+ Add Contact</button>
      </div>
      <Insights contacts={contacts} />
      {/* Category Pills */}
      <SearchFilters
        activeCategory={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        counts={stats}
      />

      {/* Error View */}
      {error && <ErrorMessage message={error} onRetry={onRetry} />}

      {/* Loading View */}
      {isLoading ? (
        <LoadingState text="Fetching contacts from C++ REST API..." />
      ) : displayedContacts.length === 0 ? (
        <EmptyState
          message={searchQuery ? `No contacts matching "${searchQuery}" in ${searchMode} search.` : 'No contacts found.'}
          isSearch={Boolean(searchQuery)}
          onAddClick={onOpenAddModal}
        />
      ) : (
        <>
          {/* Desktop Table View */}
          <div style={{ display: 'block' }}>
            <ContactTable
              contacts={displayedContacts}
              onEdit={onEdit}
              onDelete={onDelete}
              onViewDetails={onViewDetails}
            />
          </div>
        </>
      )}

    </div>
  );
};

export default Dashboard;
