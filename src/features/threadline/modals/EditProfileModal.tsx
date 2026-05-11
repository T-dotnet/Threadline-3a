import React, { useState, useEffect } from "react";
import { User, Phone, Mail, Hash, UserPlus, ShieldCheck, Save, X } from "lucide-react";
import { Modal } from "../../../components/ui/Modal";
import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Typography } from "../../../components/ui/Typography";
import { Select } from "../../../components/ui/Select";
import { cn } from "../../../lib/utils";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  initialData: {
    name: string;
    externalId: string;
    phone: string;
    referredBy: string;
    consentObtained: string;
    email: string;
  };
}

export function EditProfileModal({ isOpen, onClose, onSave, initialData }: EditProfileModalProps) {
  const [formData, setFormData] = useState(initialData);

  useEffect(() => {
    if (isOpen) {
      setFormData(initialData);
    }
  }, [isOpen, initialData]);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  const consentOptions = [
    { label: "Yes (Digital)", value: "Yes (Digital)" },
    { label: "Yes (Physical Copy)", value: "Yes (Physical Copy)" },
    { label: "Pending", value: "Pending" },
    { label: "Declined", value: "Declined" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Client Profile"
      width={600}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Info */}
          <div className="space-y-4 md:col-span-2">
            <Typography variant="label-micro" className="text-text-secondary uppercase font-bold tracking-wider">Basic Information</Typography>
            <div className="space-y-2">
              <Typography variant="label" className="text-sm font-medium text-text-secondary">Full Name</Typography>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-disabled" />
                <Input 
                  placeholder="e.g. Liam O'Sullivan" 
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="pl-10 h-11"
                />
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <Typography variant="label-micro" className="text-text-secondary uppercase font-bold tracking-wider">Contact Details</Typography>
            
            <div className="space-y-2">
              <Typography variant="label" className="text-sm font-medium text-text-secondary">Phone Number</Typography>
              <div className="relative">
                <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-disabled" />
                <Input 
                  placeholder="+61 000 000 000" 
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="pl-10 h-11"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Typography variant="label" className="text-sm font-medium text-text-secondary">Email Address</Typography>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-disabled" />
                <Input 
                  placeholder="example@mail.com" 
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="pl-10 h-11"
                />
              </div>
            </div>
          </div>

          {/* Administrative */}
          <div className="space-y-4">
            <Typography variant="label-micro" className="text-text-secondary uppercase font-bold tracking-wider">Administrative</Typography>
            
            <div className="space-y-2">
              <Typography variant="label" className="text-sm font-medium text-text-secondary">External ID</Typography>
              <div className="relative">
                <Hash size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-disabled" />
                <Input 
                  placeholder="ID Number" 
                  value={formData.externalId}
                  onChange={(e) => handleChange('externalId', e.target.value)}
                  className="pl-10 h-11"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Typography variant="label" className="text-sm font-medium text-text-secondary">Referred By</Typography>
              <div className="relative">
                <UserPlus size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-disabled" />
                <Input 
                  placeholder="Referrer Name" 
                  value={formData.referredBy}
                  onChange={(e) => handleChange('referredBy', e.target.value)}
                  className="pl-10 h-11"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 md:col-span-2">
            <div className="space-y-2">
              <Typography variant="label" className="text-sm font-medium text-text-secondary">Consent Obtained</Typography>
              <div className="relative">
                <ShieldCheck size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-disabled z-10" />
                <div className="pl-10">
                   <Select
                    value={formData.consentObtained}
                    onChange={(e) => handleChange('consentObtained', e.target.value)}
                    className="h-11 w-full"
                  >
                    {consentOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-divider flex justify-end gap-3">
          <Button variant="outline" onClick={onClose} className="h-11 px-6">
            Cancel
          </Button>
          <Button variant="brand" onClick={handleSave} className="h-11 px-8 font-bold">
            <Save size={18} className="mr-2" /> Save Changes
          </Button>
        </div>
      </div>
    </Modal>
  );
}
