import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { IconButton } from '../../components/ui/IconButton';
import { Input } from '../../components/ui/Input';
import { PALETTE } from '../../constants/colors';
import { useCreateMission, useDrones, usePollutionZones } from '../../hooks/useAquaclearQueries';
import { useToastStore } from '../../store/useToastStore';
import { useTheme } from '../../theme/useTheme';
import { PriorityLevel } from '../../types';
import { CreateMissionFormValues, createMissionSchema } from '../../utils/validation';

const PRIORITIES: PriorityLevel[] = ['critical', 'high', 'medium', 'low'];

export default function CreateMissionScreen() {
  const theme = useTheme();
  const showToast = useToastStore((s) => s.showToast);
  const dronesQuery = useDrones();
  const zonesQuery = usePollutionZones();
  const createMission = useCreateMission();

  const [selectedDroneIds, setSelectedDroneIds] = useState<string[]>(['drone-m1']);
  const [selectedZoneId, setSelectedZoneId] = useState<string>('zone-1');

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateMissionFormValues>({
    resolver: zodResolver(createMissionSchema),
    defaultValues: {
      name: '',
      locationName: 'Port East Basin',
      overview: '',
      priority: 'high',
    },
  });

  const toggleDrone = (id: string) => {
    setSelectedDroneIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const onSubmit = async (values: CreateMissionFormValues) => {
    if (selectedDroneIds.length === 0) {
      showToast('Select a drone', {
        message: 'Assign at least one marine or aerial drone',
        variant: 'warning',
      });
      return;
    }

    await createMission.mutateAsync({
      ...values,
      zoneId: selectedZoneId,
      assignedDroneIds: selectedDroneIds,
    });
    showToast('Mission planned', {
      message: 'Added to scheduled operations (Demo mode)',
      variant: 'success',
    });
    router.back();
  };

  return (
    <ScreenContainer>
      <View style={styles.topRow}>
        <IconButton
          icon={<ArrowLeft size={20} color={theme.textPrimary} />}
          onPress={() => router.back()}
          accessibilityLabel="Back"
        />
        <Text style={[styles.title, { color: theme.textPrimary }]}>Plan Cleaning Mission</Text>
      </View>

      <Card style={styles.card}>
        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Mission Name"
              placeholder="e.g., Harbor North Plastic Sweep"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.name?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="locationName"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Target Location"
              placeholder="Port East Basin"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.locationName?.message}
            />
          )}
        />

        <View style={styles.fieldGroup}>
          <Text style={[styles.label, { color: theme.textPrimary }]}>Priority Level</Text>
          <Controller
            control={control}
            name="priority"
            render={({ field: { onChange, value } }) => (
              <View style={styles.chipRow}>
                {PRIORITIES.map((p) => {
                  const active = value === p;
                  return (
                    <Pressable
                      key={p}
                      onPress={() => onChange(p)}
                      style={[
                        styles.chip,
                        {
                          backgroundColor: active ? theme.primary : theme.surfaceElevated,
                          borderColor: active ? theme.primary : theme.border,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          { color: active ? PALETTE.white : theme.textPrimary },
                        ]}
                      >
                        {p.toUpperCase()}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            )}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={[styles.label, { color: theme.textPrimary }]}>Target Zone</Text>
          <View style={styles.chipRow}>
            {(zonesQuery.data ?? []).map((z) => {
              const active = selectedZoneId === z.id;
              return (
                <Pressable
                  key={z.id}
                  onPress={() => setSelectedZoneId(z.id)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? theme.primarySoft : theme.surfaceElevated,
                      borderColor: active ? theme.primary : theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      { color: active ? theme.primary : theme.textPrimary },
                    ]}
                  >
                    {z.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={[styles.label, { color: theme.textPrimary }]}>Assign Vehicles</Text>
          <View style={styles.chipRow}>
            {(dronesQuery.data ?? []).map((d) => {
              const active = selectedDroneIds.includes(d.id);
              return (
                <Pressable
                  key={d.id}
                  onPress={() => toggleDrone(d.id)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? theme.primary : theme.surfaceElevated,
                      borderColor: active ? theme.primary : theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      { color: active ? PALETTE.white : theme.textPrimary },
                    ]}
                  >
                    {d.name} ({d.code})
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Controller
          control={control}
          name="overview"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Mission Overview"
              placeholder="Describe target debris, sweep pattern, and safety notes..."
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              multiline
              numberOfLines={3}
              style={{ minHeight: 80, textAlignVertical: 'top' }}
              error={errors.overview?.message}
            />
          )}
        />

        <Button
          title="Save Mission Plan"
          size="lg"
          fullWidth
          loading={createMission.isPending}
          onPress={() => handleSubmit(onSubmit)()}
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
  },
  card: {
    gap: 16,
  },
  fieldGroup: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
