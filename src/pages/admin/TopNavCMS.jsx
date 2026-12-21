import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import { useToast } from '../../context/ToastContext';
import {
  getDefaultTopNavMenus,
  getDefaultConditionGuidesList,
} from '../../data/conditionsGuide';
import {
  Plus,
  Trash2,
  Save,
  RotateCcw,
  ArrowUp,
  ArrowDown,
  ChevronDown,
  ChevronRight,
  ListTree,
  Edit3,
  Check,
  X,
  Link as LinkIcon,
  FolderPlus,
} from 'lucide-react';

const PAGE_PRESETS = [
  { label: 'About / Profile', to: '/about' },
  { label: 'All Services', to: '/services' },
  { label: 'Research & Awards', to: '/research' },
  { label: 'Health Blog', to: '/blog' },
  { label: 'Clinical Gallery', to: '/gallery' },
  { label: 'Appointments / Contact', to: '/contact#consultation' },
];

const toId = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const TopNavCMS = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  const [menus, setMenus] = useState([]);
  const [expandedCatIdx, setExpandedCatIdx] = useState(0);
  const [editingCatIdx, setEditingCatIdx] = useState(null);
  const [catDraft, setCatDraft] = useState({ label: '', to: '' });

  const [newCatForm, setNewCatForm] = useState({ open: false, label: '', to: '' });

  // Sub-group add state per category
  const [addingGroupForCat, setAddingGroupForCat] = useState(null);
  const [newGroupTitle, setNewGroupTitle] = useState('');

  // Sub-item modal/inline form state
  const [itemModal, setItemModal] = useState(null);
  // itemModal: { catIdx, grpIdx, itemIdx (null = add), label, linkType ('guide'|'page'), slug, to }

  const { data: settings, isLoading } = useQuery({
    queryKey: ['adminSettings'],
    queryFn: async () => {
      const res = await api.get('/admin/settings');
      return res.data.settings || {};
    },
  });

  const allConditionGuides =
    Array.isArray(settings?.conditionGuides) && settings.conditionGuides.length > 0
      ? settings.conditionGuides
      : getDefaultConditionGuidesList();

  useEffect(() => {
    if (!settings) return;
    if (Array.isArray(settings.topNavMenus) && settings.topNavMenus.length > 0) {
      setMenus(settings.topNavMenus);
    } else {
      setMenus(getDefaultTopNavMenus(settings.conditionGuides));
    }
  }, [settings]);

  const saveMutation = useMutation({
    mutationFn: async (nextMenus) => {
      const res = await api.patch('/admin/settings', { topNavMenus: nextMenus });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminSettings'] });
      queryClient.invalidateQueries({ queryKey: ['publicSettings'] });
      success('Top navigation menu updated.');
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to save navigation menu.'),
  });

  const persistMenus = (nextMenus) => {
    setMenus(nextMenus);
  };

  const moveItem = (arr, fromIdx, toIdx) => {
    if (toIdx < 0 || toIdx >= arr.length) return arr;
    const copy = [...arr];
    const [picked] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, picked);
    return copy;
  };

  // Main Category Handlers
  const handleAddCategory = (e) => {
    e.preventDefault();
    const label = newCatForm.label.trim();
    if (!label) return error('Main menu name is required.');
    const next = [
      ...menus,
      {
        id: toId(label) || `menu-${Date.now()}`,
        label,
        ...(newCatForm.to.trim() ? { to: newCatForm.to.trim() } : {}),
        groups: [],
      },
    ];
    persistMenus(next);
    setExpandedCatIdx(next.length - 1);
    setNewCatForm({ open: false, label: '', to: '' });
  };

  const handleSaveCategoryEdit = (idx) => {
    const label = catDraft.label.trim();
    if (!label) return error('Menu name cannot be empty.');
    const next = menus.map((m, i) =>
      i === idx
        ? {
            ...m,
            label,
            id: m.id || toId(label),
            to: catDraft.to.trim(),
          }
        : m
    );
    persistMenus(next);
    setEditingCatIdx(null);
  };

  const handleDeleteCategory = (idx) => {
    const target = menus[idx];
    if (!window.confirm(`Delete "${target?.label}" and all its sub-items?`)) return;
    const next = menus.filter((_, i) => i !== idx);
    persistMenus(next);
    if (expandedCatIdx === idx) setExpandedCatIdx(null);
  };

  // Sub-group Handlers
  const handleAddGroup = (catIdx) => {
    const title = newGroupTitle.trim();
    if (!title) return error('Sub-group title is required.');
    const next = menus.map((m, i) =>
      i === catIdx
        ? {
            ...m,
            groups: [...(m.groups || []), { title, items: [] }],
          }
        : m
    );
    persistMenus(next);
    setAddingGroupForCat(null);
    setNewGroupTitle('');
  };

  const handleDeleteGroup = (catIdx, grpIdx) => {
    const grp = menus[catIdx]?.groups?.[grpIdx];
    if (!window.confirm(`Remove sub-group "${grp?.title}"?`)) return;
    const next = menus.map((m, i) =>
      i === catIdx
        ? {
            ...m,
            groups: (m.groups || []).filter((_, g) => g !== grpIdx),
          }
        : m
    );
    persistMenus(next);
  };

  const handleRenameGroup = (catIdx, grpIdx, title) => {
    const next = menus.map((m, i) =>
      i === catIdx
        ? {
            ...m,
            groups: (m.groups || []).map((g, gi) => (gi === grpIdx ? { ...g, title } : g)),
          }
        : m
    );
    persistMenus(next);
  };

  // Sub-item Handlers
  const openAddItemModal = (catIdx, grpIdx) => {
    const firstGuide = allConditionGuides[0];
    setItemModal({
      catIdx,
      grpIdx,
      itemIdx: null,
      label: '',
      linkType: 'page',
      slug: firstGuide?.slug || '',
      to: '/about',
    });
  };

  const openEditItemModal = (catIdx, grpIdx, itemIdx, item) => {
    const isGuide = Boolean(item.slug && !item.to);
    setItemModal({
      catIdx,
      grpIdx,
      itemIdx,
      label: item.label || '',
      linkType: isGuide ? 'guide' : 'page',
      slug: item.slug || allConditionGuides[0]?.slug || '',
      to: item.to || '/about',
    });
  };

  const handleSaveItemModal = (e) => {
    e.preventDefault();
    if (!itemModal) return;
    const label = itemModal.label.trim();
    if (!label) return error('Sub-item label is required.');

    let newItem;
    if (itemModal.linkType === 'guide') {
      if (!itemModal.slug) return error('Please select a condition guide.');
      const matched = allConditionGuides.find((g) => g.slug === itemModal.slug);
      newItem = {
        label,
        slug: itemModal.slug,
        ...(matched?.serviceSlug ? { serviceSlug: matched.serviceSlug } : {}),
      };
    } else {
      const to = itemModal.to.trim();
      if (!to) return error('Page path or URL is required.');
      newItem = { label, to };
    }

    const next = menus.map((m, ci) => {
      if (ci !== itemModal.catIdx) return m;
      return {
        ...m,
        groups: (m.groups || []).map((g, gi) => {
          if (gi !== itemModal.grpIdx) return g;
          const items = [...(g.items || [])];
          if (itemModal.itemIdx !== null) {
            items[itemModal.itemIdx] = newItem;
          } else {
            items.push(newItem);
          }
          return { ...g, items };
        }),
      };
    });

    persistMenus(next);
    setItemModal(null);
  };

  const handleDeleteSubItem = (catIdx, grpIdx, itemIdx) => {
    const next = menus.map((m, ci) => {
      if (ci !== catIdx) return m;
      return {
        ...m,
        groups: (m.groups || []).map((g, gi) =>
          gi === grpIdx
            ? { ...g, items: (g.items || []).filter((_, ii) => ii !== itemIdx) }
            : g
        ),
      };
    });
    persistMenus(next);
  };

  const handleMoveSubItem = (catIdx, grpIdx, itemIdx, dir) => {
    const next = menus.map((m, ci) => {
      if (ci !== catIdx) return m;
      return {
        ...m,
        groups: (m.groups || []).map((g, gi) =>
          gi === grpIdx
            ? { ...g, items: moveItem(g.items || [], itemIdx, itemIdx + dir) }
            : g
        ),
      };
    });
    persistMenus(next);
  };

  const handleResetDefaults = () => {
    if (!window.confirm('Reset top navigation menus back to the default structure?')) return;
    const defaults = getDefaultTopNavMenus(settings?.conditionGuides);
    setMenus(defaults);
    saveMutation.mutate(defaults);
  };

  if (isLoading) {
    return <div className="py-16 text-center text-sm text-slate-500">Loading navigation settings...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-extrabold text-brand-navy flex items-center gap-2.5">
            <ListTree className="w-6 h-6 text-brand-teal" />
            <span>Top Navigation Bar Manager</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage Sports Injuries, Joint Replacement, Other Conditions, The Doctor, Resources, Appointments and their sub-menus dynamically.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-600 text-xs font-semibold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Default</span>
          </button>
          <button
            type="button"
            onClick={() => setNewCatForm({ open: true, label: '', to: '' })}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-brand-navy text-xs font-bold transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Main Menu</span>
          </button>
          <button
            type="button"
            disabled={saveMutation.isPending}
            onClick={() => saveMutation.mutate(menus)}
            className="inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-teal-dark text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-subtle transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saveMutation.isPending ? 'Saving...' : 'Save Navigation'}</span>
          </button>
        </div>
      </div>

      {/* Add Main Category Form */}
      {newCatForm.open && (
        <form
          onSubmit={handleAddCategory}
          className="p-4 rounded-2xl bg-white border-2 border-brand-teal/40 shadow-subtle grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
        >
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1">
              Main Menu Title *
            </label>
            <input
              type="text"
              required
              value={newCatForm.label}
              onChange={(e) => setNewCatForm({ ...newCatForm, label: e.target.value })}
              placeholder="e.g. Spine & Back"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1">
              Direct Link (optional if no dropdown)
            </label>
            <input
              type="text"
              value={newCatForm.to}
              onChange={(e) => setNewCatForm({ ...newCatForm, to: e.target.value })}
              placeholder="e.g. /contact#consultation"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="flex-1 bg-brand-teal text-white py-2 px-4 rounded-xl text-xs font-bold"
            >
              Add Menu
            </button>
            <button
              type="button"
              onClick={() => setNewCatForm({ open: false, label: '', to: '' })}
              className="p-2 rounded-xl bg-slate-100 text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* Main Menu Accordions */}
      <div className="space-y-3">
        {menus.map((cat, catIdx) => {
          const isExpanded = expandedCatIdx === catIdx;
          const isEditingThis = editingCatIdx === catIdx;
          const groups = cat.groups || [];
          const totalItems = groups.reduce((acc, g) => acc + (g.items?.length || 0), 0);

          return (
            <div
              key={`${cat.id || cat.label}-${catIdx}`}
              className="rounded-2xl bg-white border border-slate-200 shadow-subtle overflow-hidden"
            >
              {/* Main Menu Header Row */}
              <div className="px-4 py-3.5 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 flex-1 min-w-[200px]">
                  <button
                    type="button"
                    onClick={() => setExpandedCatIdx(isExpanded ? null : catIdx)}
                    className="p-1.5 rounded-lg hover:bg-slate-200/70 text-brand-navy"
                  >
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>

                  {isEditingThis ? (
                    <div className="flex flex-wrap items-center gap-2 flex-1">
                      <input
                        type="text"
                        value={catDraft.label}
                        onChange={(e) => setCatDraft({ ...catDraft, label: e.target.value })}
                        placeholder="Menu label"
                        className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-brand-navy"
                      />
                      <input
                        type="text"
                        value={catDraft.to}
                        onChange={(e) => setCatDraft({ ...catDraft, to: e.target.value })}
                        placeholder="Direct link (if no sub-items)"
                        className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-600"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveCategoryEdit(catIdx)}
                        className="p-1.5 rounded-lg bg-brand-teal text-white"
                        title="Save"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingCatIdx(null)}
                        className="p-1.5 rounded-lg bg-slate-200 text-slate-600"
                        title="Cancel"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setExpandedCatIdx(isExpanded ? null : catIdx)}
                      className="text-left flex items-center gap-2.5 flex-wrap"
                    >
                      <span className="text-sm font-heading font-extrabold text-brand-navy">
                        {cat.label}
                      </span>
                      {totalItems > 0 ? (
                        <span className="px-2 py-0.5 rounded-full bg-brand-teal-light text-brand-teal-dark text-[10px] font-bold">
                          {groups.length} group{groups.length !== 1 ? 's' : ''} • {totalItems} sub-item
                          {totalItems !== 1 ? 's' : ''}
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 text-[10px] font-semibold">
                          Direct link: {cat.to || '/contact#consultation'}
                        </span>
                      )}
                    </button>
                  )}
                </div>

                {/* Main Menu Actions */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={catIdx === 0}
                    onClick={() => persistMenus(moveItem(menus, catIdx, catIdx - 1))}
                    className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 disabled:opacity-30"
                    title="Move up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={catIdx === menus.length - 1}
                    onClick={() => persistMenus(moveItem(menus, catIdx, catIdx + 1))}
                    className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 disabled:opacity-30"
                    title="Move down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCatIdx(catIdx);
                      setCatDraft({ label: cat.label || '', to: cat.to || '' });
                    }}
                    className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-200"
                    title="Rename / edit link"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(catIdx)}
                    className="p-1.5 rounded-lg text-red-500 hover:bg-red-50"
                    title="Delete main menu"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Expanded Sub-Groups & Sub-Items */}
              {isExpanded && (
                <div className="p-4 sm:p-5 space-y-4 border-t border-slate-100">
                  {groups.length === 0 ? (
                    <div className="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-center space-y-2">
                      <p className="text-xs text-slate-500">
                        No dropdown sub-items yet. This menu currently acts as a direct link to{' '}
                        <code className="text-brand-teal-dark font-semibold">
                          {cat.to || '/contact#consultation'}
                        </code>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setAddingGroupForCat(catIdx);
                          setNewGroupTitle('');
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-teal text-white text-xs font-bold"
                      >
                        <FolderPlus className="w-3.5 h-3.5" />
                        <span>Add Dropdown Sub-Group</span>
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {groups.map((grp, grpIdx) => (
                        <div
                          key={`${grp.title}-${grpIdx}`}
                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 flex flex-col justify-between"
                        >
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/80">
                              <input
                                type="text"
                                value={grp.title}
                                onChange={(e) => handleRenameGroup(catIdx, grpIdx, e.target.value)}
                                className="flex-1 bg-transparent text-xs font-extrabold uppercase tracking-wider text-brand-teal-dark focus:outline-none focus:bg-white focus:px-2 py-1 rounded"
                              />
                              <button
                                type="button"
                                onClick={() => handleDeleteGroup(catIdx, grpIdx)}
                                className="p-1 rounded text-red-400 hover:text-red-600 hover:bg-red-50"
                                title="Delete sub-group"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="space-y-1.5">
                              {(grp.items || []).map((item, itemIdx) => (
                                <div
                                  key={`${item.label}-${itemIdx}`}
                                  className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-white border border-slate-200/80 text-xs"
                                >
                                  <div className="min-w-0 flex-1">
                                    <p className="font-semibold text-brand-navy truncate">
                                      {item.label}
                                    </p>
                                    <p className="text-[10px] text-slate-400 truncate flex items-center gap-1">
                                      <LinkIcon className="w-2.5 h-2.5 shrink-0" />
                                      <span>
                                        {item.to
                                          ? item.to
                                          : item.serviceSlug
                                          ? `/services/${item.serviceSlug}?condition=${item.slug}`
                                          : `/conditions/${item.slug}`}
                                      </span>
                                    </p>
                                  </div>

                                  <div className="flex items-center gap-0.5 shrink-0">
                                    <button
                                      type="button"
                                      disabled={itemIdx === 0}
                                      onClick={() => handleMoveSubItem(catIdx, grpIdx, itemIdx, -1)}
                                      className="p-1 rounded text-slate-400 hover:text-brand-navy disabled:opacity-30"
                                    >
                                      <ArrowUp className="w-3 h-3" />
                                    </button>
                                    <button
                                      type="button"
                                      disabled={itemIdx === (grp.items?.length || 0) - 1}
                                      onClick={() => handleMoveSubItem(catIdx, grpIdx, itemIdx, 1)}
                                      className="p-1 rounded text-slate-400 hover:text-brand-navy disabled:opacity-30"
                                    >
                                      <ArrowDown className="w-3 h-3" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        openEditItemModal(catIdx, grpIdx, itemIdx, item)
                                      }
                                      className="p-1 rounded text-slate-500 hover:text-brand-teal"
                                    >
                                      <Edit3 className="w-3 h-3" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteSubItem(catIdx, grpIdx, itemIdx)}
                                      className="p-1 rounded text-red-400 hover:text-red-600"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => openAddItemModal(catIdx, grpIdx)}
                            className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg border border-dashed border-slate-300 hover:border-brand-teal text-xs font-semibold text-brand-navy hover:text-brand-teal-dark bg-white transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add Sub-Item</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add Sub-Group Inline */}
                  {groups.length > 0 && (
                    <div>
                      {addingGroupForCat === catIdx ? (
                        <div className="flex items-center gap-2 max-w-sm">
                          <input
                            type="text"
                            value={newGroupTitle}
                            onChange={(e) => setNewGroupTitle(e.target.value)}
                            placeholder="Sub-group title (e.g. Elbow, Wrist)"
                            className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => handleAddGroup(catIdx)}
                            className="px-3 py-1.5 rounded-xl bg-brand-teal text-white text-xs font-bold"
                          >
                            Add
                          </button>
                          <button
                            type="button"
                            onClick={() => setAddingGroupForCat(null)}
                            className="p-1.5 rounded-xl bg-slate-100 text-slate-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setAddingGroupForCat(catIdx);
                            setNewGroupTitle('');
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-brand-navy transition-colors"
                        >
                          <FolderPlus className="w-3.5 h-3.5" />
                          <span>Add Sub-Group</span>
                        </button>
                      )}
                    </div>
                  )}

                  {groups.length === 0 && addingGroupForCat === catIdx && (
                    <div className="flex items-center gap-2 max-w-sm mx-auto">
                      <input
                        type="text"
                        value={newGroupTitle}
                        onChange={(e) => setNewGroupTitle(e.target.value)}
                        placeholder="Sub-group title (e.g. Appointments)"
                        className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddGroup(catIdx)}
                        className="px-3 py-1.5 rounded-xl bg-brand-teal text-white text-xs font-bold"
                      >
                        Add
                      </button>
                      <button
                        type="button"
                        onClick={() => setAddingGroupForCat(null)}
                        className="p-1.5 rounded-xl bg-slate-100 text-slate-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add / Edit Sub-Item Modal */}
      {itemModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveItemModal}
            className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-heading font-extrabold text-brand-navy">
                {itemModal.itemIdx !== null ? 'Edit Sub-Item' : 'Add Sub-Item'}
              </h3>
              <button
                type="button"
                onClick={() => setItemModal(null)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">
                Display Name *
              </label>
              <input
                type="text"
                required
                value={itemModal.label}
                onChange={(e) => setItemModal({ ...itemModal, label: e.target.value })}
                placeholder="e.g. Rotator Cuff Tear or Profile & Credentials"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Link Destination Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setItemModal({ ...itemModal, linkType: 'guide' })}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors ${
                    itemModal.linkType === 'guide'
                      ? 'bg-brand-teal text-white border-brand-teal'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  Condition Guide
                </button>
                <button
                  type="button"
                  onClick={() => setItemModal({ ...itemModal, linkType: 'page' })}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors ${
                    itemModal.linkType === 'page'
                      ? 'bg-brand-teal text-white border-brand-teal'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  Website Page / URL
                </button>
              </div>
            </div>

            {itemModal.linkType === 'guide' ? (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">
                  Select Condition Guide *
                </label>
                <select
                  value={itemModal.slug}
                  onChange={(e) => {
                    const slug = e.target.value;
                    const found = allConditionGuides.find((g) => g.slug === slug);
                    setItemModal((prev) => ({
                      ...prev,
                      slug,
                      label: prev.label || found?.title || '',
                    }));
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                >
                  {allConditionGuides.map((g) => (
                    <option key={g.slug} value={g.slug}>
                      {g.title} ({g.category})
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy">
                  Page Path or Custom URL *
                </label>
                <input
                  type="text"
                  required
                  value={itemModal.to}
                  onChange={(e) => setItemModal({ ...itemModal, to: e.target.value })}
                  placeholder="/about or https://..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {PAGE_PRESETS.map((preset) => (
                    <button
                      key={preset.to}
                      type="button"
                      onClick={() =>
                        setItemModal((prev) => ({
                          ...prev,
                          to: preset.to,
                          label: prev.label || preset.label,
                        }))
                      }
                      className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-brand-teal-light text-[10px] font-semibold text-brand-navy transition-colors"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setItemModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-brand-teal hover:bg-brand-teal-dark text-white text-xs font-bold"
              >
                {itemModal.itemIdx !== null ? 'Update Item' : 'Add Item'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default TopNavCMS;
