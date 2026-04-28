'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@clerk/nextjs';
import axios from 'axios';
import { Plus, Users, Heart, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CareContact {
  id: string;
  name: string;
  relationship: string;
  email?: string;
  phone?: string;
  helpCategories: string[];
}

export default function CareCirclePage() {
  const { userId } = useAuth();
  const [contacts, setContacts] = useState<CareContact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    relationship: 'family',
    email: '',
    phone: '',
    helpCategories: [] as string[],
  });

  useEffect(() => {
    if (!userId) return;

    const fetchContacts = async () => {
      try {
        const response = await axios.get('/api/care-circle');
        setContacts(response.data);
      } catch (error) {
        console.error('Error fetching care circle:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchContacts();
  }, [userId]);

  const handleAddContact = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/care-circle', formData);
      setContacts([...contacts, response.data]);
      setFormData({
        name: '',
        relationship: 'family',
        email: '',
        phone: '',
        helpCategories: [],
      });
      setShowForm(false);
    } catch (error) {
      console.error('Error adding contact:', error);
    }
  };

  const relationshipEmojis: Record<string, string> = {
    family: '👨‍👩‍👧‍👦',
    friend: '👫',
    professional: '👨‍⚕️',
    volunteer: '🤝',
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Care Circle</h1>
            <p className="text-text-secondary">
              Trusted people who support you. AI will suggest when to ask for help.
            </p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="btn-premium gap-2"
          >
            <Plus className="w-4 h-4" /> Add Contact
          </Button>
        </div>

        {/* Add Contact Form */}
        {showForm && (
          <div className="glass-card p-6">
            <form onSubmit={handleAddContact} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="bg-transparent border border-white border-opacity-10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary-accent transition"
                  required
                />
                <select
                  value={formData.relationship}
                  onChange={(e) =>
                    setFormData({ ...formData, relationship: e.target.value })
                  }
                  className="bg-surface border border-white border-opacity-10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary-accent transition"
                >
                  <option value="family">Family</option>
                  <option value="friend">Friend</option>
                  <option value="professional">Professional</option>
                  <option value="volunteer">Volunteer</option>
                </select>
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="bg-transparent border border-white border-opacity-10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary-accent transition"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="bg-transparent border border-white border-opacity-10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary-accent transition"
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" className="btn-premium">
                  Add to Care Circle
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Contacts List */}
        {isLoading ? (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-primary-accent mx-auto mb-4 opacity-50" />
            <p className="text-text-secondary">Loading your care circle...</p>
          </div>
        ) : contacts.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <Heart className="w-12 h-12 text-primary-accent mx-auto mb-4 opacity-50" />
            <p className="text-text-secondary mb-4">
              Your care circle is empty. Add trusted people who can support you.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {contacts.map((contact) => (
              <div key={contact.id} className="wellness-card">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">
                      {relationshipEmojis[contact.relationship] || '👤'}
                    </span>
                    <div>
                      <h3 className="font-semibold">{contact.name}</h3>
                      <p className="text-xs text-text-secondary capitalize">
                        {contact.relationship}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-text-secondary">
                  {contact.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      <span>{contact.email}</span>
                    </div>
                  )}
                  {contact.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      <span>{contact.phone}</span>
                    </div>
                  )}
                </div>

                {contact.helpCategories && contact.helpCategories.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-white border-opacity-10">
                    <p className="text-xs text-text-secondary mb-2">
                      Can help with:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {contact.helpCategories.map((category) => (
                        <span
                          key={category}
                          className="px-2 py-1 rounded text-xs bg-primary-accent bg-opacity-10 text-primary-accent"
                        >
                          {category}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
