import { zodResolver } from '@hookform/resolvers/zod';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import { ArrowLeft, Camera, MapPin, X } from 'lucide-react-native';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { IconButton } from '../../components/ui/IconButton';
import { Input } from '../../components/ui/Input';
import { PALETTE } from '../../constants/colors';
import { APP_CONFIG } from '../../constants/config';
import { useCreateReport } from '../../hooks/useAquaclearQueries';
import { useTranslation } from '../../i18n';
import { useAppStore } from '../../store/useAppStore';
import { useToastStore } from '../../store/useToastStore';
import { useTheme } from '../../theme/useTheme';
import { PollutionCategory } from '../../types';
import { CreateReportFormValues, createReportSchema } from '../../utils/validation';

const CATEGORIES: { key: PollutionCategory; label: string }[] = [
  { key: 'plastic', label: 'Plastic Waste' },
  { key: 'floating_waste', label: 'Floating Waste' },
  { key: 'oil', label: 'Oil Pollution' },
  { key: 'other', label: 'Other Visible Pollution' },
];

export default function CreateReportScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const user = useAppStore((s) => s.user);
  const showToast = useToastStore((s) => s.showToast);
  const createReport = useCreateReport();

  const [imageUri, setImageUri] = useState<string | undefined>(undefined);
  const [coords, setCoords] = useState({
    latitude: APP_CONFIG.defaultMapRegion.latitude,
    longitude: APP_CONFIG.defaultMapRegion.longitude,
  });
  const [locating, setLocating] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CreateReportFormValues>({
    resolver: zodResolver(createReportSchema),
    defaultValues: {
      title: '',
      category: 'plastic',
      locationName: '',
      description: '',
    },
  });

  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      showToast('Permission required', {
        message: 'Allow photo library access to attach evidence',
        variant: 'warning',
      });
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.7,
    });
    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleCaptureLocation = async () => {
    setLocating(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        showToast('Location permission denied', { variant: 'warning' });
        return;
      }
      const pos = await Location.getCurrentPositionAsync({});
      setCoords({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      });
      setValue(
        'locationName',
        `GPS (${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)})`,
        { shouldValidate: true }
      );
      showToast('Location captured', { variant: 'success' });
    } catch {
      showToast('Using coastal reference', {
        message: 'Could not read GPS; filled default coordinates',
        variant: 'info',
      });
      setValue('locationName', 'Algiers Bay Coastal Sector', { shouldValidate: true });
    } finally {
      setLocating(false);
    }
  };

  const onSubmit = async (values: CreateReportFormValues) => {
    await createReport.mutateAsync({
      ...values,
      latitude: coords.latitude,
      longitude: coords.longitude,
      imageUri,
      reportedBy: user?.name ?? 'Field Operator',
    });
    showToast('Report submitted', {
      message: 'Your pollution report is now pending review',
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
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          {t.reports.createReport}
        </Text>
      </View>

      <Card style={styles.card}>
        <Controller
          control={control}
          name="title"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Report Title"
              placeholder="e.g., Plastic bottles near harbor wall"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.title?.message}
            />
          )}
        />

        <View style={styles.fieldGroup}>
          <Text style={[styles.label, { color: theme.textPrimary }]}>{t.reports.category}</Text>
          <Controller
            control={control}
            name="category"
            render={({ field: { onChange, value } }) => (
              <View style={styles.chipRow}>
                {CATEGORIES.map((cat) => {
                  const active = value === cat.key;
                  return (
                    <Pressable
                      key={cat.key}
                      onPress={() => onChange(cat.key)}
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
                        {cat.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            )}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Controller
            control={control}
            name="locationName"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label={t.reports.location}
                placeholder="Harbor pier, cove, or coordinates"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                leftIcon={<MapPin size={18} color={theme.textSecondary} />}
                error={errors.locationName?.message}
              />
            )}
          />
          <Button
            title={t.reports.useCurrentLocation}
            variant="secondary"
            size="sm"
            loading={locating}
            leftIcon={<MapPin size={15} color={theme.primary} />}
            onPress={handleCaptureLocation}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={[styles.label, { color: theme.textPrimary }]}>{t.reports.addPhoto}</Text>
          {imageUri ? (
            <View style={styles.previewWrap}>
              <Image source={{ uri: imageUri }} style={styles.previewImg} />
              <Pressable
                onPress={() => setImageUri(undefined)}
                style={styles.removeImgBtn}
                accessibilityLabel="Remove photo"
              >
                <X size={16} color={PALETTE.white} />
              </Pressable>
            </View>
          ) : (
            <Pressable
              onPress={handlePickImage}
              style={[
                styles.uploadBox,
                { backgroundColor: theme.surfaceElevated, borderColor: theme.border },
              ]}
            >
              <Camera size={22} color={theme.primary} />
              <Text style={[styles.uploadText, { color: theme.textSecondary }]}>
                Tap to select photo evidence
              </Text>
            </Pressable>
          )}
        </View>

        <Controller
          control={control}
          name="description"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label={t.reports.description}
              placeholder="Describe waste density, visible hazards, or shoreline impact..."
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              multiline
              numberOfLines={4}
              style={{ minHeight: 96, textAlignVertical: 'top' }}
              error={errors.description?.message}
            />
          )}
        />

        <Button
          title={t.reports.submitReport}
          size="lg"
          fullWidth
          loading={createReport.isPending}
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
    fontSize: 21,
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
    fontSize: 12.5,
    fontWeight: '600',
  },
  uploadBox: {
    height: 110,
    borderRadius: 14,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  uploadText: {
    fontSize: 13,
    fontWeight: '500',
  },
  previewWrap: {
    position: 'relative',
    borderRadius: 14,
    overflow: 'hidden',
  },
  previewImg: {
    width: '100%',
    height: 180,
  },
  removeImgBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(11, 31, 51, 0.75)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
